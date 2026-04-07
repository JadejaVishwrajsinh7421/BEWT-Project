import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { Calendar } from 'lucide-react';

const statusBadge = s => {
    const map = { pending: 'badge-pending', approved: 'badge-approved', rejected: 'badge-rejected' };
    return <span className={`badge ${map[s] || ''}`}>{s}</span>;
};

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetch = () => {
        setLoading(true);
        api.get('/bookings/mine')
            .then(r => setBookings(r.data))
            .catch(() => toast.error('Failed to load bookings'))
            .finally(() => setLoading(false));
    };

    useEffect(fetch, []);

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="page-title mb-0">My Bookings</h1>
                <button onClick={fetch} className="btn-secondary text-sm py-1.5">Refresh</button>
            </div>

            <div className="glass-card overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>
                ) : bookings.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 flex flex-col items-center">
                        <Calendar className="w-12 h-12 mb-3 text-gray-500 opacity-50 block" />
                        <p>No bookings yet. <a href="/book" className="text-indigo-400 hover:underline">Book a resource</a></p>
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Resource</th>
                                <th>Start</th>
                                <th>End</th>
                                <th>Status</th>
                                <th>Approver</th>
                                <th>Created</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((b, i) => (
                                <tr key={b._id}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td className="font-medium text-white">{b.resource?.resourceName}</td>
                                    <td className="text-sm">{new Date(b.startDateTime).toLocaleString()}</td>
                                    <td className="text-sm">{new Date(b.endDateTime).toLocaleString()}</td>
                                    <td>{statusBadge(b.status)}</td>
                                    <td className="text-gray-400">{b.approver?.name || '—'}</td>
                                    <td className="text-gray-500 text-xs">{new Date(b.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
