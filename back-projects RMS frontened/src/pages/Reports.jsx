import React, { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { BarChart2, Loader2 } from 'lucide-react';

const reportOptions = [
    { value: 'resource-wise', label: 'Resource-wise Booking Report' },
    { value: 'resource-type-usage', label: 'Resource Type Usage Report' },
    { value: 'maintenance-history', label: 'Maintenance History Report' },
    { value: 'monthly-summary', label: 'Monthly Summary' },
];

const Reports = () => {
    const [reportType, setReportType] = useState('resource-wise');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);

    const generate = async () => {
        setLoading(true);
        setData(null);
        try {
            const { data: result } = await api.get(`/reports/${reportType}`);
            setData(result);
            const count = Array.isArray(result) ? result.length : Object.keys(result).length;
            if (!count) toast.info('No data for this report');
            else toast.success('Report generated!');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Report generation failed');
        } finally {
            setLoading(false);
        }
    };

    const renderTable = () => {
        if (!data) return null;

        // Resource-wise
        if (reportType === 'resource-wise') {
            const rows = Array.isArray(data) ? data : [];
            return (
                <table className="data-table">
                    <thead><tr><th>#</th><th>Resource</th><th>Total Bookings</th></tr></thead>
                    <tbody>
                        {rows.length === 0
                            ? <tr><td colSpan={3} className="text-center py-8 text-gray-500">No data</td></tr>
                            : rows.map((r, i) => (
                                <tr key={i}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td className="font-medium text-white">{r.resourceName}</td>
                                    <td className="text-blue-300 font-semibold">{r.totalBookings}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            );
        }

        // Type usage
        if (reportType === 'resource-type-usage') {
            const rows = Array.isArray(data) ? data : [];
            return (
                <table className="data-table">
                    <thead><tr><th>#</th><th>Resource Type</th><th>Usage Count</th></tr></thead>
                    <tbody>
                        {rows.length === 0
                            ? <tr><td colSpan={3} className="text-center py-8 text-gray-500">No data</td></tr>
                            : rows.map((r, i) => (
                                <tr key={i}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td className="font-medium text-white">{r.resourceType}</td>
                                    <td className="text-emerald-300 font-semibold">{r.usageCount}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            );
        }

        // Maintenance history
        if (reportType === 'maintenance-history') {
            const rows = Array.isArray(data) ? data : [];
            return (
                <table className="data-table">
                    <thead><tr><th>#</th><th>Resource</th><th>Type</th><th>Scheduled</th><th>Status</th><th>Notes</th></tr></thead>
                    <tbody>
                        {rows.length === 0
                            ? <tr><td colSpan={6} className="text-center py-8 text-gray-500">No data</td></tr>
                            : rows.map((m, i) => (
                                <tr key={i}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td className="font-medium text-white">{m.resource?.resourceName}</td>
                                    <td>{m.maintenanceType}</td>
                                    <td>{new Date(m.scheduledDate).toLocaleDateString()}</td>
                                    <td><span className={`badge ${m.status === 'completed' ? 'badge-completed' : 'badge-pending'}`}>{m.status}</span></td>
                                    <td className="text-gray-400 text-xs">{m.notes || '—'}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            );
        }

        // Monthly summary
        if (reportType === 'monthly-summary') {
            const bookings = Array.isArray(data?.bookingSummary) ? data.bookingSummary : [];
            // Group by month
            const monthMap = {};
            bookings.forEach(b => {
                const key = `${b._id.year}-${String(b._id.month).padStart(2, '0')}`;
                if (!monthMap[key]) monthMap[key] = { month: key, pending: 0, approved: 0, rejected: 0, total: 0 };
                monthMap[key][b._id.status] = b.count;
                monthMap[key].total += b.count;
            });
            const rows = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
            return (
                <table className="data-table">
                    <thead><tr><th>#</th><th>Month</th><th>Total</th><th>Approved</th><th>Pending</th><th>Rejected</th></tr></thead>
                    <tbody>
                        {rows.length === 0
                            ? <tr><td colSpan={6} className="text-center py-8 text-gray-500">No data</td></tr>
                            : rows.map((m, i) => (
                                <tr key={i}>
                                    <td className="text-gray-500">{i + 1}</td>
                                    <td className="font-medium text-white">{m.month}</td>
                                    <td className="text-blue-300 font-semibold">{m.total}</td>
                                    <td className="text-emerald-400">{m.approved || 0}</td>
                                    <td className="text-yellow-400">{m.pending || 0}</td>
                                    <td className="text-red-400">{m.rejected || 0}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            );
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <h1 className="page-title">Reports</h1>

            <div className="glass-card p-5 mb-6">
                <div className="flex flex-col sm:flex-row gap-4 items-end">
                    <div className="flex-1">
                        <label className="form-label">Report Type</label>
                        <select
                            value={reportType}
                            onChange={e => { setReportType(e.target.value); setData(null); }}
                            className="form-input"
                        >
                            {reportOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                    </div>
                    <button onClick={generate} disabled={loading} className="btn-primary py-2.5 px-6">
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="animate-spin w-4 h-4" />
                                Generating…
                            </span>
                        ) : <span className="flex items-center gap-2"><BarChart2 className="w-4 h-4" /> Generate Report</span>}
                    </button>
                </div>
            </div>

            {data !== null ? (
                <div className="glass-card overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
                        <h2 className="text-sm font-semibold text-gray-300">
                            {reportOptions.find(o => o.value === reportType)?.label}
                        </h2>
                    </div>
                    {renderTable()}
                </div>
            ) : !loading && (
                <div className="text-center py-16 text-gray-600 flex flex-col items-center">
                    <BarChart2 className="w-16 h-16 mb-4 text-gray-500 opacity-50 block" />
                    <p>Select a report type and click Generate</p>
                </div>
            )}
        </div>
    );
};

export default Reports;
