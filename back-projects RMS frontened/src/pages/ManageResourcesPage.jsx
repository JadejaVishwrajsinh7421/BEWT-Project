import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const ManageResourcesPage = () => {
  const [resources, setResources] = useState([]);
  const [types, setTypes] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [form, setForm] = useState({ resourceName: "", resourceType: "", building: "", floorNumber: 0, description: "" });

  const load = async () => {
    const [resData, typeData, buildingData] = await Promise.all([
      api.get("/resources"),
      api.get("/resource-types"),
      api.get("/buildings")
    ]);
    setResources(resData.data);
    setTypes(typeData.data);
    setBuildings(buildingData.data);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/resources", form);
      setForm({ resourceName: "", resourceType: "", building: "", floorNumber: 0, description: "" });
      toast.success("Resource added");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add resource");
    }
  };

  return (
    <div className="space-y-5 p-4">
      <h1 className="text-2xl font-bold">Manage Resources</h1>
      <form onSubmit={add} className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-2">
        <input className="rounded border p-2" placeholder="Resource Name" value={form.resourceName} onChange={(e) => setForm({ ...form, resourceName: e.target.value })} required />
        <select className="rounded border p-2" value={form.resourceType} onChange={(e) => setForm({ ...form, resourceType: e.target.value })} required>
          <option value="">Select Type</option>
          {types.map((t) => <option key={t._id} value={t._id}>{t.typeName}</option>)}
        </select>
        <select className="rounded border p-2" value={form.building} onChange={(e) => setForm({ ...form, building: e.target.value })} required>
          <option value="">Select Building</option>
          {buildings.map((b) => <option key={b._id} value={b._id}>{b.buildingName}</option>)}
        </select>
        <input className="rounded border p-2" type="number" value={form.floorNumber} onChange={(e) => setForm({ ...form, floorNumber: Number(e.target.value) })} required />
        <input className="rounded border p-2 md:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="rounded bg-blue-600 py-2 text-white md:col-span-2">Add Resource</button>
      </form>
      <div className="overflow-x-auto rounded-lg border bg-white p-4">
        <table className="w-full text-left text-sm">
          <thead><tr><th>Name</th><th>Type</th><th>Building</th><th>Floor</th></tr></thead>
          <tbody>
            {resources.map((r) => (
              <tr key={r._id} className="border-t"><td>{r.resourceName}</td><td>{r.resourceType?.typeName}</td><td>{r.building?.buildingName}</td><td>{r.floorNumber}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageResourcesPage;