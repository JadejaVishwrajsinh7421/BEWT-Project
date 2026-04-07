import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';

const emptyForm = { resourceName: '', resourceType: '', building: '', capacity: '', floor: '' };

const Resources = () => {
    const [resources, setResources] = useState([]);
    const [types, setTypes] = useState([]);
    const [buildings, setBuildings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const fetchAll = () => {
        setLoading(true);
        Promise.all([api.get('/resources'), api.get('/resource-types'), api.get('/buildings')])
            .then(([r, t, b]) => { setResources(r.data); setTypes(t.data); setBuildings(b.data); })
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
                await api.put(`/resources/${editId}`, form);
                toast.success('Updated');
            } else {
                await api.post('/resources', form);
                toast.success('Resource added');
            }
            setForm(emptyForm); setEditId(null); fetchAll();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSaving(false); }
    };

    const handleEdit = (r) => {
        setEditId(r._id);
        setForm({ resourceName: r.resourceName, resourceType: r.resourceType?._id || '', building: r.building?._id || '', capacity: r.capacity || '', floor: r.floor || '' });
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/resources/${deleteId}`);
            toast.success('Deleted');
            fetchAll();
        } catch (err) { toast.error(err.response?.data?.message || 'Delete failed'); }
        finally { setDeleteId(null); }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            {deleteId && (
                <ConfirmDialog
                    message="Delete this resource? Related bookings may be affected."
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                />
            )}

            <h1 className="page-title">Manage Resources</h1>

            <div className="glass-card p-6 mb-6">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">{editId ? 'Edit Resource' : 'Add New Resource'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input name="resourceName" value={form.resourceName} onChange={handleChange} className="form-input" placeholder="Resource Name (e.g. Lab 101)" required />
                    <select name="resourceType" value={form.resourceType} onChange={handleChange} className="form-input" required>
                        <option value="">Select Resource Type</option>
                        {types.map(t => <option key={t._id} value={t._id}>{t.typeName}</option>)}
                    </select>
                    <select name="building" value={form.building} onChange={handleChange} className="form-input" required>
                        <option value="">Select Building</option>
                        {buildings.map(b => <option key={b._id} value={b._id}>{b.buildingName} ({b.buildingNumber})</option>)}
                    </select>
                    <input name="capacity" type="number" value={form.capacity} onChange={handleChange} className="form-input" placeholder="Capacity" min={1} />
                    <input name="floor" type="number" value={form.floor} onChange={handleChange} className="form-input" placeholder="Floor Number" min={0} />
                    <div className="flex gap-3">
                        <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving…' : editId ? 'Update' : 'Add Resource'}</button>
                        {editId && <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); }} className="btn-secondary">Cancel</button>}
                    </div>
                </form>
            </div>

            <div className="glass-card overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>
                ) : (
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Name</th><th>Type</th><th>Building</th><th>Cap.</th><th>Floor</th><th>Actions</th></tr></thead>
                        <tbody>
                            {resources.length === 0
                                ? <tr><td colSpan={7} className="text-center py-8 text-gray-500">No resources yet</td></tr>
                                : resources.map((r, i) => (
                                    <tr key={r._id}>
                                        <td className="text-gray-500">{i + 1}</td>
                                        <td className="font-medium text-white">{r.resourceName}</td>
                                        <td><span className="badge badge-approved">{r.resourceType?.typeName}</span></td>
                                        <td>{r.building?.buildingName}</td>
                                        <td>{r.capacity || '—'}</td>
                                        <td>{r.floor ?? '—'}</td>
                                        <td>
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEdit(r)} className="text-xs btn-secondary py-1 px-2">Edit</button>
                                                <button onClick={() => setDeleteId(r._id)} className="text-xs btn-danger py-1 px-2">Delete</button>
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

export default Resources;
