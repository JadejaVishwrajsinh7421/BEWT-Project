import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';

const Storage = () => {
    const [cupboards, setCupboards] = useState([]);
    const [shelves, setShelves] = useState([]);
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cupForm, setCupForm] = useState({ resource: '', cupboardName: '', totalShelves: '' });
    const [shelfForm, setShelfForm] = useState({ cupboard: '', shelfNumber: '', capacity: '', description: '' });
    const [savingCup, setSavingCup] = useState(false);
    const [savingShelf, setSavingShelf] = useState(false);

    const fetchAll = () => {
        setLoading(true);
        Promise.all([api.get('/storage/cupboards'), api.get('/storage/shelves'), api.get('/resources')])
            .then(([c, s, r]) => { setCupboards(c.data); setShelves(s.data); setResources(r.data); })
            .catch(() => toast.error('Failed to load data'))
            .finally(() => setLoading(false));
    };

    useEffect(fetchAll, []);

    const handleCupSubmit = async e => {
        e.preventDefault();
        setSavingCup(true);
        try {
            await api.post('/storage/cupboards', cupForm);
            toast.success('Cupboard added');
            setCupForm({ resource: '', cupboardName: '', totalShelves: '' });
            fetchAll();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSavingCup(false); }
    };

    const handleShelfSubmit = async e => {
        e.preventDefault();
        setSavingShelf(true);
        try {
            await api.post('/storage/shelves', shelfForm);
            toast.success('Shelf added');
            setShelfForm({ cupboard: '', shelfNumber: '', capacity: '', description: '' });
            fetchAll();
        } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
        finally { setSavingShelf(false); }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
            <h1 className="page-title">Manage Storage (Cupboards & Shelves)</h1>

            {/* Cupboard Form */}
            <div className="glass-card p-6">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">Add Cupboard</h2>
                <form onSubmit={handleCupSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                        <label className="form-label">Resource</label>
                        <select value={cupForm.resource} onChange={e => setCupForm({ ...cupForm, resource: e.target.value })} className="form-input" required>
                            <option value="">Select resource…</option>
                            {resources.map(r => <option key={r._id} value={r._id}>{r.resourceName}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="form-label">Cupboard Name</label>
                        <input value={cupForm.cupboardName} onChange={e => setCupForm({ ...cupForm, cupboardName: e.target.value })} className="form-input" placeholder="Lab Storage 1" required />
                    </div>
                    <div>
                        <label className="form-label">Total Shelves</label>
                        <input type="number" value={cupForm.totalShelves} onChange={e => setCupForm({ ...cupForm, totalShelves: e.target.value })} className="form-input" placeholder="4" min="1" required />
                    </div>
                    <div className="md:col-span-3">
                        <button type="submit" disabled={savingCup} className="btn-primary">{savingCup ? 'Saving…' : 'Add Cupboard'}</button>
                    </div>
                </form>
            </div>

            {/* Cupboards Table */}
            <div className="glass-card overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-800"><h2 className="text-sm font-semibold text-gray-300">Cupboards</h2></div>
                {loading ? <div className="flex justify-center py-8"><div className="w-7 h-7 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div> : (
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Name</th><th>Resource</th><th>Total Shelves</th></tr></thead>
                        <tbody>
                            {cupboards.length === 0 ? <tr><td colSpan={4} className="text-center py-6 text-gray-500">No cupboards</td></tr>
                                : cupboards.map((c, i) => (
                                    <tr key={c._id}><td className="text-gray-500">{i + 1}</td><td className="font-medium text-white">{c.cupboardName}</td><td className="text-indigo-300">{c.resource?.resourceName}</td><td>{c.totalShelves}</td></tr>
                                ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Shelf Form */}
            <div className="glass-card p-6">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">Add Shelf</h2>
                <form onSubmit={handleShelfSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <div>
                        <label className="form-label">Cupboard</label>
                        <select value={shelfForm.cupboard} onChange={e => setShelfForm({ ...shelfForm, cupboard: e.target.value })} className="form-input" required>
                            <option value="">Select cupboard…</option>
                            {cupboards.map(c => <option key={c._id} value={c._id}>{c.cupboardName}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="form-label">Shelf #</label>
                        <input type="number" value={shelfForm.shelfNumber} onChange={e => setShelfForm({ ...shelfForm, shelfNumber: e.target.value })} className="form-input" placeholder="1" min="1" required />
                    </div>
                    <div>
                        <label className="form-label">Capacity</label>
                        <input type="number" value={shelfForm.capacity} onChange={e => setShelfForm({ ...shelfForm, capacity: e.target.value })} className="form-input" placeholder="30" min="1" required />
                    </div>
                    <div>
                        <label className="form-label">Description</label>
                        <input value={shelfForm.description} onChange={e => setShelfForm({ ...shelfForm, description: e.target.value })} className="form-input" placeholder="Optional" />
                    </div>
                    <div className="md:col-span-4">
                        <button type="submit" disabled={savingShelf} className="btn-primary">{savingShelf ? 'Saving…' : 'Add Shelf'}</button>
                    </div>
                </form>
            </div>

            {/* Shelves Table */}
            <div className="glass-card overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-800"><h2 className="text-sm font-semibold text-gray-300">Shelves</h2></div>
                {loading ? <div className="flex justify-center py-8"><div className="w-7 h-7 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div> : (
                    <table className="data-table">
                        <thead><tr><th>#</th><th>Cupboard</th><th>Shelf #</th><th>Capacity</th><th>Description</th></tr></thead>
                        <tbody>
                            {shelves.length === 0 ? <tr><td colSpan={5} className="text-center py-6 text-gray-500">No shelves</td></tr>
                                : shelves.map((s, i) => (
                                    <tr key={s._id}><td className="text-gray-500">{i + 1}</td><td className="text-indigo-300">{s.cupboard?.cupboardName}</td><td>{s.shelfNumber}</td><td>{s.capacity}</td><td className="text-gray-400">{s.description || '—'}</td></tr>
                                ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Storage;
