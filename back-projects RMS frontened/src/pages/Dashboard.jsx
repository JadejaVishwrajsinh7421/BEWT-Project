import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Calendar, Clock, CheckCircle, PieChart as PieChartIcon, FileText, CheckSquare, Layers, Wrench, BarChart2 } from 'lucide-react';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'];

const StatCard = ({ label, value, color, icon }) => (
    <div className="stat-card">
        <div className="flex items-center justify-between">
            <span className="text-2xl">{icon}</span>
            <span className={`text-3xl font-bold ${color}`}>{value ?? '—'}</span>
        </div>
        <p className="text-sm text-gray-400 mt-2">{label}</p>
    </div>
);

/* Custom label for pie slices */
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
    if (percent < 0.05) return null;
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
        <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
            {`${(percent * 100).toFixed(0)}%`}
        </text>
    );
};

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [typeUsage, setTypeUsage] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/dashboard'),
            api.get('/reports/resource-type-usage').catch(() => ({ data: [] }))
        ])
            .then(([dashRes, typeRes]) => {
                setStats(dashRes.data);
                setTypeUsage(typeRes.data || []);
            })
            .catch(() => toast.error('Failed to load dashboard'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        </div>
    );

    /* Bar chart data */
    const barData = stats?.monthlyUsage?.map(m => ({ month: m.label, Bookings: m.count })) || [];

    /* Booking Status pie data */
    const total = stats?.totalBookings || 0;
    const pending = stats?.pendingApprovals || 0;
    const upcoming = stats?.upcomingBookings?.length || 0;
    const approvedCount = Math.max(0, total - pending - Math.max(0, total - pending - upcoming));
    const bookingStatusData = [
        { name: 'Pending', value: pending },
        { name: 'Approved', value: upcoming },
        { name: 'Others', value: Math.max(0, total - pending - upcoming) },
    ].filter(d => d.value > 0);

    /* Resource type pie data */
    const typeData = typeUsage.map(t => ({ name: t.resourceType, value: t.usageCount }));

    const PIE_TOOLTIP = {
        contentStyle: { backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px', color: '#f1f5f9', fontSize: 12 }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-white">
                    Welcome, <span className="text-indigo-400">{user?.name}</span> 👋
                </h1>
                <p className="text-gray-400 text-sm mt-1">Resource Management System — Darshan University</p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard label="Total Resources" value={stats?.totalResources} color="text-indigo-400" icon={<LayoutDashboard size={28} />} />
                <StatCard label="Total Bookings" value={stats?.totalBookings} color="text-blue-400" icon={<Calendar size={28} />} />
                <StatCard label="Pending Approvals" value={stats?.pendingApprovals} color="text-yellow-400" icon={<Clock size={28} />} />
                <StatCard label="Maintenance Alerts" value={stats?.maintenanceAlerts?.length} color="text-red-400" icon={<Wrench size={28} />} />
            </div>

            {/* Charts row: Bar + Booking Status Pie */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

                {/* Monthly Bar Chart */}
                <div className="glass-card p-5">
                    <h2 className="text-base font-semibold text-white mb-4 flex items-center"><BarChart2 className="w-5 h-5 mr-2 text-indigo-400" /> Monthly Booking Usage</h2>
                    {barData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={barData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                                <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                                <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} allowDecimals={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px', color: '#f1f5f9' }} />
                                <Bar dataKey="Bookings" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-48 text-gray-500 text-sm gap-2">
                            <span className="text-3xl">📭</span>
                            <span>No booking data yet</span>
                        </div>
                    )}
                </div>

                {/* Booking Status Pie Chart */}
                <div className="glass-card p-5">
                    <h2 className="text-base font-semibold text-white mb-4 flex items-center"><PieChartIcon className="w-5 h-5 mr-2 text-emerald-400" /> Booking Status Distribution</h2>
                    {bookingStatusData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={bookingStatusData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={85}
                                    innerRadius={38}
                                    labelLine={false}
                                    label={renderCustomLabel}
                                >
                                    {bookingStatusData.map((_, i) => (
                                        <Cell
                                            key={i}
                                            fill={['#f59e0b', '#10b981', '#6b7280'][i % 3]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip {...PIE_TOOLTIP} />
                                <Legend
                                    iconType="circle"
                                    iconSize={8}
                                    formatter={v => <span style={{ color: '#d1d5db', fontSize: 12 }}>{v}</span>}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-48 text-gray-500 text-sm gap-2">
                            <span className="text-3xl">📭</span>
                            <span>No booking data yet</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Resource Type Usage Pie + Maintenance Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

                {/* Resource Type Pie */}
                <div className="glass-card p-5">
                    <h2 className="text-base font-semibold text-white mb-4 flex items-center"><Layers className="w-5 h-5 mr-2 text-amber-400" /> Resource Type Usage</h2>
                    {typeData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={typeData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={85}
                                    labelLine={false}
                                    label={renderCustomLabel}
                                >
                                    {typeData.map((_, i) => (
                                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip {...PIE_TOOLTIP} />
                                <Legend
                                    iconType="circle"
                                    iconSize={8}
                                    formatter={v => <span style={{ color: '#d1d5db', fontSize: 12 }}>{v}</span>}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-48 text-gray-500 text-sm gap-2">
                            <Layers className="w-8 h-8 text-gray-500" />
                            <span>No usage data yet — approve some bookings first</span>
                        </div>
                    )}
                </div>

                {/* Maintenance Alerts */}
                <div className="glass-card p-5">
                    <h2 className="text-base font-semibold text-white mb-4 flex items-center"><Wrench className="w-5 h-5 mr-2 text-red-400" /> Upcoming Maintenance</h2>
                    {stats?.maintenanceAlerts?.length > 0 ? (
                        <div className="space-y-2 overflow-y-auto max-h-52">
                            {stats.maintenanceAlerts.map(m => (
                                <div key={m._id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                                    <div>
                                        <p className="text-sm font-medium text-white">{m.resource?.resourceName}</p>
                                        <p className="text-xs text-gray-400">{m.maintenanceType}</p>
                                    </div>
                                    <span className="text-xs text-yellow-400 whitespace-nowrap">
                                        {new Date(m.scheduledDate).toLocaleDateString()}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-48 text-gray-500 text-sm gap-2">
                            <CheckCircle className="w-8 h-8 text-emerald-500" />
                            <span>No upcoming maintenance alerts</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Upcoming Bookings */}
            <div className="glass-card p-5 mb-6">
                <h2 className="text-base font-semibold text-white mb-4 flex items-center"><Calendar className="w-5 h-5 mr-2 text-blue-400" /> Upcoming Approved Bookings</h2>
                {stats?.upcomingBookings?.length > 0 ? (
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Resource</th>
                                <th>User</th>
                                <th>Start</th>
                                <th>End</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.upcomingBookings.map(b => (
                                <tr key={b._id}>
                                    <td className="text-indigo-300">{b.resource?.resourceName}</td>
                                    <td>{b.user?.name}</td>
                                    <td>{new Date(b.startDateTime).toLocaleString()}</td>
                                    <td>{new Date(b.endDateTime).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <p className="text-gray-500 text-sm text-center py-6">No upcoming bookings</p>
                )}
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap gap-3">
                <Link to="/book" className="btn-primary text-sm flex items-center gap-2"><Calendar className="w-4 h-4" /> New Booking</Link>
                <Link to="/my-bookings" className="btn-secondary text-sm flex items-center gap-2"><FileText className="w-4 h-4" /> My Bookings</Link>
            </div>
        </div>
    );
};

export default Dashboard;
