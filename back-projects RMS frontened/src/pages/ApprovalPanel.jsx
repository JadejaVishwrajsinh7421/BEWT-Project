import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { CheckCircle, Lightbulb } from 'lucide-react';

const statusBadge = s => {
    const map = { pending: 'badge-pending', approved: 'badge-approved', rejected: 'badge-rejected' };
    return <span className={`badge ${map[s] || ''}`}>{s}</span>;
};

const ApprovalPanel = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState({});

    const fetch = () => {
        setLoading(true);
        api.get('/approvals/pending')
            .then(r => setBookings(r.data))
            .catch(() => toast.error('Failed to load pending bookings'))
            .finally(() => setLoading(false));
    };

    useEffect(fetch, []);

    const decide = async (id, action) => {
        setProcessing(p => ({ ...p, [id]: true }));
        try {
            await api.patch(`/approvals/${id}`, { action });
            toast.success(`Booking ${action} successfully`);
            fetch();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Action failed');
        } finally {
            setProcessing(p => ({ ...p, [id]: false }));
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="page-title mb-0">Approval Panel</h1>
                    <p className="text-sm text-gray-500 mt-1">Review and approve or reject pending booking requests</p>
                </div>
                <button onClick={fetch} className="btn-secondary text-sm py-1.5">Refresh</button>
            </div>

            {/* Pending count badge */}
            {!loading && (
                <div className="mb-4">
                    <span className="badge badge-pending text-sm px-3 py-1">
                        {bookings.length} Pending {bookings.length === 1 ? 'Request' : 'Requests'}
                    </span>
                </div>
            )}

            <div className="glass-card overflow-hidden">
                {loading ? (
                    <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>
                ) : bookings.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 flex flex-col items-center">
                        <CheckCircle className="w-12 h-12 mb-3 text-emerald-500 opacity-80 block" />
                        <p>No pending bookings to review</p>
                    </div>
                ) : (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Resource</th>
                                <th>Requested By</th>
                                <th>Start</th>
                                <th>End</th>
                                <th>Submitted</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((b, i) => (
                                <tr key={b._id}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td>
                                        <div className="font-medium text-white">{b.resource?.resourceName}</div>
                                    </td>
                                    <td>
                                        <div className="text-sm text-white">{b.user?.name}</div>
                                        <div className="text-xs text-gray-500">{b.user?.email}</div>
                                    </td>
                                    <td className="text-sm">{new Date(b.startDateTime).toLocaleString()}</td>
                                    <td className="text-sm">{new Date(b.endDateTime).toLocaleString()}</td>
                                    <td className="text-xs text-gray-500">{new Date(b.createdAt).toLocaleDateString()}</td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => decide(b._id, 'approved')}
                                                disabled={processing[b._id]}
                                                className="text-xs btn-success py-1 px-3"
                                            >
                                                {processing[b._id] ? '…' : 'Approve'}
                                            </button>
                                            <button
                                                onClick={() => decide(b._id, 'rejected')}
                                                disabled={processing[b._id]}
                                                className="text-xs btn-danger py-1 px-3"
                                            >
                                                {processing[b._id] ? '…' : 'Reject'}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <div className="mt-4 p-3 bg-gray-900 border border-gray-800 rounded-lg text-xs text-gray-500 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-yellow-500 shrink-0" />
                <span>When a booking is approved, a post-booking maintenance alert is automatically created.</span>
            </div>
        </div>
    );
};

export default ApprovalPanel;
