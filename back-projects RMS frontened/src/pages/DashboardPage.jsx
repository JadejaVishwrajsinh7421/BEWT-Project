import { useEffect, useState } from "react";
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import api from "../api/client";
import PageLoader from "../components/PageLoader";

const StatCard = ({ label, value }) => (
  <div className="rounded-lg border bg-white p-4 shadow-sm">
    <p className="text-sm text-slate-500">{label}</p>
    <p className="text-2xl font-semibold text-slate-900">{value}</p>
  </div>
);

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/dashboard");
        setData(res.data);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Resources" value={data?.totalResources || 0} />
        <StatCard label="Total Bookings" value={data?.totalBookings || 0} />
        <StatCard label="Pending Approvals" value={data?.pendingApprovals || 0} />
      </div>

      <div className="rounded-lg border bg-white p-4 shadow-sm">
        <h2 className="mb-3 font-semibold">Monthly Usage Chart</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.monthlyUsage || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-2 font-semibold">Upcoming Bookings</h2>
          <ul className="space-y-2 text-sm">
            {(data?.upcomingBookings || []).map((b) => (
              <li key={b._id} className="rounded bg-slate-50 p-2">
                {b.resource?.resourceName} - {new Date(b.startDateTime).toLocaleString()}
              </li>
            ))}
            {!data?.upcomingBookings?.length && <li className="text-slate-500">No upcoming bookings</li>}
          </ul>
        </div>

        <div className="rounded-lg border bg-white p-4 shadow-sm">
          <h2 className="mb-2 font-semibold">Maintenance Alerts</h2>
          <ul className="space-y-2 text-sm">
            {(data?.maintenanceAlerts || []).map((m) => (
              <li key={m._id} className="rounded bg-slate-50 p-2">
                {m.resource?.resourceName} - {new Date(m.scheduledDate).toLocaleDateString()} ({m.status})
              </li>
            ))}
            {!data?.maintenanceAlerts?.length && <li className="text-slate-500">No pending alerts</li>}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;