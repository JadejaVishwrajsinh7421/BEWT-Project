import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';

const emptyForm = { resource: '', maintenanceType: '', scheduledDate: '', status: 'pending', notes: '' };

const MaintenancePanel = () => {
    const [records, setRecords] = useState([]);
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const fetchAll = () => {
        setLoading(true);
        Promise.all([api.get('/maintenance'), api.get('/resources')])
            .then(([m, r]) => { setRecords(m.data); setResources(r.data); })
            .catch(() => toast.error('Failed to load maintenance data'))
            .finally(() => setLoading(false));
    };

    useEffect(fetchAll, []);
    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async e => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editId) {
                await api.put(`/maintenance/${editId}`, form);
                toast.success('Updated');
            } else {
                await api.post('/maintenance', form);
                toast.success('Maintenance record added');
            }
            setForm(emptyForm);
            setEditId(null);
            fetchAll();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSaving(false); }
    };

    const handleEdit = m => {
        setEditId(m._id);
        setForm({
            resource: m.resource?._id || '',
            maintenanceType: m.maintenanceType,
            scheduledDate: m.scheduledDate?.slice(0, 10),
            status: m.status,
            notes: m.notes || ''
        });
    };

    const handleDelete = async () => {
        try { await api.delete(`/maintenance/${deleteId}`); toast.success('Deleted'); fetchAll(); }
        catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setDeleteId(null); }
    };

    const statusBadge = s => {
        const map = { pending: 'badge-pending', completed: 'badge-completed' };
        return <span className={`badge ${map[s] || 'badge-pending'}`}>{s}</span>;
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            {deleteId && (
                <ConfirmDialog
                    message="Delete this maintenance record? This cannot be undone."
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                />
            )}
            <h1 className="page-title">Maintenance Panel</h1>

            {/* Form */}
            <div className="glass-card p-6 mb-6">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">{editId ? 'Edit Record' : 'Add Maintenance Schedule'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="form-label">Resource</label>
                        <select name="resource" value={form.resource} onChange={handleChange} className="form-input" required>
                            <option value="">Select resource…</option>
                            {resources.map(r => <option key={r._id} value={r._id}>{r.resourceName}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="form-label">Maintenance Type</label>
                        <input name="maintenanceType" value={form.maintenanceType} onChange={handleChange} className="form-input" placeholder="E.g. Deep Cleaning, Electrical Check" required />
                    </div>
                    <div>
                        <label className="form-label">Scheduled Date</label>
                        <input type="date" name="scheduledDate" value={form.scheduledDate} onChange={handleChange} className="form-input" required />
                    </div>
                    <div>
                        <label className="form-label">Status</label>
                        <select name="status" value={form.status} onChange={handleChange} className="form-input">
                            <option value="pending">Pending</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label className="form-label">Notes</label>
                        <textarea name="notes" value={form.notes} onChange={handleChange} className="form-input" rows={2} placeholder="Optional notes" />
                    </div>
                    <div className="md:col-span-2 flex gap-3">
                        <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving…' : editId ? 'Update' : 'Add Record'}</button>
                        {editId && <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); }} className="btn-secondary">Cancel</button>}
                    </div>
                </form>
            </div>

            {/* Table */}
            <div className="glass-card overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>
                ) : (
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Resource</th><th>Type</th><th>Scheduled</th><th>Status</th><th>Notes</th><th>Actions</th></tr></thead>
                        <tbody>
                            {records.length === 0 ? (
                                <tr><td colSpan={7} className="text-center py-8 text-gray-500">No maintenance records</td></tr>
                            ) : records.map((m, i) => (
                                <tr key={m._id}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td className="font-medium text-white">{m.resource?.resourceName}</td>
                                    <td className="text-gray-300">{m.maintenanceType}</td>
                                    <td>{new Date(m.scheduledDate).toLocaleDateString()}</td>
                                    <td>{statusBadge(m.status)}</td>
                                    <td className="text-gray-400 text-xs max-w-xs truncate">{m.notes || '—'}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button onClick={() => handleEdit(m)} className="text-xs btn-secondary py-1 px-2">Edit</button>
                                            <button onClick={() => handleDelete(m._id)} className="text-xs btn-danger py-1 px-2">Del</button>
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

export default MaintenancePanel;
