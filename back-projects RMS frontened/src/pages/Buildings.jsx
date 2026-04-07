import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import ConfirmDialog from '../components/ConfirmDialog';

const emptyForm = { buildingName: '', buildingNumber: '', totalFloors: '' };

const Buildings = () => {
    const [buildings, setBuildings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState(emptyForm);
    const [editId, setEditId] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const fetchBuildings = () => {
        setLoading(true);
        api.get('/buildings')
            .then(r => setBuildings(r.data))
            .catch(() => toast.error('Failed to load buildings'))
            .finally(() => setLoading(false));
    };

    useEffect(fetchBuildings, []);
    const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editId) {
                await api.put(`/buildings/${editId}`, form);
                toast.success('Updated');
            } else {
                await api.post('/buildings', form);
                toast.success('Building added');
            }
            setForm(emptyForm); setEditId(null); fetchBuildings();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSaving(false); }
    };

    const handleEdit = (b) => { setEditId(b._id); setForm({ buildingName: b.buildingName, buildingNumber: b.buildingNumber, totalFloors: b.totalFloors }); };

    const handleDelete = async () => {
        try {
            await api.delete(`/buildings/${deleteId}`);
            toast.success('Deleted');
            fetchBuildings();
        } catch (err) { toast.error(err.response?.data?.message || 'Delete failed'); }
        finally { setDeleteId(null); }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {deleteId && (
                <ConfirmDialog
                    message="Delete this building? This cannot be undone."
                    onConfirm={handleDelete}
                    onCancel={() => setDeleteId(null)}
                />
            )}

            <h1 className="page-title">Manage Buildings</h1>

            <div className="glass-card p-6 mb-6">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">{editId ? 'Edit Building' : 'Add New Building'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input name="buildingName" value={form.buildingName} onChange={handleChange} className="form-input" placeholder="Building Name" required />
                    <input name="buildingNumber" value={form.buildingNumber} onChange={handleChange} className="form-input" placeholder="Block (e.g. A)" required />
                    <input name="totalFloors" type="number" value={form.totalFloors} onChange={handleChange} className="form-input" placeholder="Total Floors" required min={1} />
                    <div className="sm:col-span-3 flex gap-3">
                        <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving…' : editId ? 'Update' : 'Add Building'}</button>
                        {editId && <button type="button" onClick={() => { setEditId(null); setForm(emptyForm); }} className="btn-secondary">Cancel</button>}
                    </div>
                </form>
            </div>

            <div className="glass-card overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>
                ) : (
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Name</th><th>Block</th><th>Floors</th><th>Actions</th></tr></thead>
                        <tbody>
                            {buildings.length === 0
                                ? <tr><td colSpan={5} className="text-center py-8 text-gray-500">No buildings yet</td></tr>
                                : buildings.map((b, i) => (
                                    <tr key={b._id}>
                                        <td className="text-gray-500">{i + 1}</td>
                                        <td className="font-medium text-white">{b.buildingName}</td>
                                        <td>{b.buildingNumber}</td>
                                        <td>{b.totalFloors}</td>
                                        <td>
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEdit(b)} className="text-xs btn-secondary py-1 px-2">Edit</button>
                                                <button onClick={() => setDeleteId(b._id)} className="text-xs btn-danger py-1 px-2">Delete</button>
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

export default Buildings;
