import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const ManageFacilitiesPage = () => {
  const [facilities, setFacilities] = useState([]);
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({ resource: "", facilityName: "", details: "" });

  const load = async () => {
    const [fData, rData] = await Promise.all([api.get("/facilities"), api.get("/resources")]);
    setFacilities(fData.data);
    setResources(rData.data);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/facilities", form);
      toast.success("Facility added");
      setForm({ resource: "", facilityName: "", details: "" });
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add facility");
    }
  };

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-bold">Manage Facilities</h1>
      <form onSubmit={add} className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-3">
        <select className="rounded border p-2" value={form.resource} onChange={(e) => setForm({ ...form, resource: e.target.value })} required>
          <option value="">Select Resource</option>
          {resources.map((r) => <option key={r._id} value={r._id}>{r.resourceName}</option>)}
        </select>
        <input className="rounded border p-2" placeholder="Facility Name" value={form.facilityName} onChange={(e) => setForm({ ...form, facilityName: e.target.value })} required />
        <input className="rounded border p-2" placeholder="Details" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} />
        <button className="rounded bg-blue-600 py-2 text-white md:col-span-3">Add Facility</button>
      </form>
      <div className="rounded-lg border bg-white p-4">
        <ul className="space-y-2 text-sm">
          {facilities.map((f) => <li key={f._id} className="rounded bg-slate-50 p-2">{f.resource?.resourceName}: {f.facilityName}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default ManageFacilitiesPage;