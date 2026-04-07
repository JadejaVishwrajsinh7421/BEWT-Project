import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';

const ResourceTypes = () => {
    const [types, setTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ typeName: '' });
    const [saving, setSaving] = useState(false);
    const [editId, setEditId] = useState(null);
    const [deleteId, setDeleteId] = useState(null);

    const fetchTypes = () => {
        setLoading(true);
        api.get('/resource-types')
            .then(r => setTypes(r.data))
            .catch(() => toast.error('Failed to load resource types'))
            .finally(() => setLoading(false));
    };

    useEffect(fetchTypes, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.typeName.trim()) return toast.error('Type name is required');
        setSaving(true);
        try {
            if (editId) {
                await api.put(`/resource-types/${editId}`, form);
                toast.success('Resource type updated');
            } else {
                await api.post('/resource-types', form);
                toast.success('Resource type created');
            }
            setForm({ typeName: '' });
            setEditId(null);
            fetchTypes();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error saving');
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (rt) => { setEditId(rt._id); setForm({ typeName: rt.typeName }); };

    const handleDelete = async () => {
        try {
            await api.delete(`/resource-types/${deleteId}`);
            toast.success('Deleted successfully');
            fetchTypes();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Delete failed');
        } finally {
            setDeleteId(null);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {deleteId && (
                <ConfirmDialog
                    message="Delete this resource type? This cannot be undone."
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                />
            )}

            <h1 className="page-title">Manage Resource Types</h1>

            <div className="glass-card p-6 mb-6">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">{editId ? 'Edit Resource Type' : 'Add New Resource Type'}</h2>
                <form onSubmit={handleSubmit} className="flex gap-3">
                    <input
                        type="text"
                        value={form.typeName}
                        onChange={e => setForm({ typeName: e.target.value })}
                        className="form-input"
                        placeholder="E.g. Classroom, Lab, Auditorium…"
                    />
                    <button type="submit" disabled={saving} className="btn-primary whitespace-nowrap">
                        {saving ? 'Saving…' : editId ? 'Update' : 'Add Type'}
                    </button>
                    {editId && (
                        <button type="button" onClick={() => { setEditId(null); setForm({ typeName: '' }); }} className="btn-secondary">
                            Cancel
                        </button>
                    )}
                </form>
            </div>

            <div className="glass-card overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : (
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Type Name</th><th>Actions</th></tr></thead>
                        <tbody>
                            {types.length === 0 ? (
                                <tr><td colSpan={3} className="text-center py-8 text-gray-500">No resource types yet</td></tr>
                            ) : types.map((rt, i) => (
                                <tr key={rt._id}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td className="font-medium text-white">{rt.typeName}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button onClick={() => handleEdit(rt)} className="text-xs btn-secondary py-1 px-2">Edit</button>
                                            <button onClick={() => setDeleteId(rt._id)} className="text-xs btn-danger py-1 px-2">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default ResourceTypes;
