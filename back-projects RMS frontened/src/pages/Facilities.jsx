import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';

const emptyForm = { facilityName: '', resource: '', details: '' };

const Facilities = () => {
    const [facilities, setFacilities] = useState([]);
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const fetchAll = () => {
        setLoading(true);
        Promise.all([api.get('/facilities'), api.get('/resources')])
            .then(([f, r]) => { setFacilities(f.data); setResources(r.data); })
            .catch(() => toast.error('Failed to load data'))
            .finally(() => setLoading(false));
    };

    useEffect(fetchAll, []);
    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editId) {
                await api.put(`/facilities/${editId}`, form);
                toast.success('Updated');
            } else {
                await api.post('/facilities', form);
                toast.success('Facility added');
            }
            setForm(emptyForm); setEditId(null); fetchAll();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSaving(false); }
    };

    const handleEdit = (f) => {
        setEditId(f._id);
        setForm({ facilityName: f.facilityName, resource: f.resource?._id || '', details: f.details || '' });
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/facilities/${deleteId}`);
            toast.success('Deleted');
            fetchAll();
        } catch (err) { toast.error(err.response?.data?.message || 'Delete failed'); }
        finally { setDeleteId(null); }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {deleteId && (
                <ConfirmDialog
                    message="Delete this facility? This cannot be undone."
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                />
            )}

            <h1 className="page-title">Manage Facilities</h1>

            <div className="glass-card p-6 mb-6">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">{editId ? 'Edit Facility' : 'Add Facility'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input name="facilityName" value={form.facilityName} onChange={handleChange} className="form-input" placeholder="Facility Name (e.g. Projector)" required />
                    <select name="resource" value={form.resource} onChange={handleChange} className="form-input" required>
                        <option value="">Select Resource</option>
                        {resources.map(r => <option key={r._id} value={r._id}>{r.resourceName}</option>)}
                    </select>
                    <div className="sm:col-span-2">
                        <input name="details" value={form.details} onChange={handleChange} className="form-input" placeholder="Details (optional)" />
                    </div>
                    <div className="sm:col-span-2 flex gap-3">
                        <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving…' : editId ? 'Update' : 'Add Facility'}</button>
                        {editId && <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); }} className="btn-secondary">Cancel</button>}
                    </div>
                </form>
            </div>

            <div className="glass-card overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>
                ) : (
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Facility</th><th>Resource</th><th>Details</th><th>Actions</th></tr></thead>
                        <tbody>
                            {facilities.length === 0
                                ? <tr><td colSpan={5} className="text-center py-8 text-gray-500">No facilities yet</td></tr>
                                : facilities.map((f, i) => (
                                    <tr key={f._id}>
                                        <td className="text-gray-500">{i + 1}</td>
                                        <td className="font-medium text-white">{f.facilityName}</td>
                                        <td>{f.resource?.resourceName}</td>
                                        <td className="text-gray-400 text-xs">{f.details || '—'}</td>
                                        <td>
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEdit(f)} className="text-xs btn-secondary py-1 px-2">Edit</button>
                                                <button onClick={() => setDeleteId(f._id)} className="text-xs btn-danger py-1 px-2">Delete</button>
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

export default Facilities;
