import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const MaintenancePanelPage = () => {
  const [items, setItems] = useState([]);
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({ resource: "", maintenanceType: "", scheduledDate: "", notes: "" });

  const load = async () => {
    const [maintenanceData, resourceData] = await Promise.all([api.get("/maintenance"), api.get("/resources")]);
    setItems(maintenanceData.data);
    setResources(resourceData.data);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/maintenance", form);
      toast.success("Maintenance scheduled");
      setForm({ resource: "", maintenanceType: "", scheduledDate: "", notes: "" });
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to schedule maintenance");
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await api.patch(`/maintenance/${id}/status`, { status });
      load();
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="space-y-5 p-4">
      <h1 className="text-2xl font-bold">Maintenance Panel</h1>
      <form onSubmit={add} className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-2">
        <select className="rounded border p-2" value={form.resource} onChange={(e) => setForm({ ...form, resource: e.target.value })} required>
          <option value="">Select Resource</option>
          {resources.map((r) => <option key={r._id} value={r._id}>{r.resourceName}</option>)}
        </select>
        <input className="rounded border p-2" placeholder="Maintenance Type" value={form.maintenanceType} onChange={(e) => setForm({ ...form, maintenanceType: e.target.value })} required />
        <input className="rounded border p-2" type="date" value={form.scheduledDate} onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })} required />
        <input className="rounded border p-2" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
        <button className="rounded bg-blue-600 py-2 text-white md:col-span-2">Add Maintenance</button>
      </form>
      <div className="overflow-x-auto rounded-lg border bg-white p-4">
        <table className="w-full text-left text-sm">
          <thead><tr><th>Resource</th><th>Type</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {items.map((m) => (
              <tr key={m._id} className="border-t">
                <td>{m.resource?.resourceName}</td>
                <td>{m.maintenanceType}</td>
                <td>{new Date(m.scheduledDate).toLocaleDateString()}</td>
                <td className="capitalize">{m.status}</td>
                <td>
                  <button onClick={() => changeStatus(m._id, m.status === "pending" ? "completed" : "pending")} className="rounded bg-slate-700 px-2 py-1 text-white">
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MaintenancePanelPage;