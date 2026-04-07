import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const ManageBuildingsPage = () => {
  const [buildings, setBuildings] = useState([]);
  const [form, setForm] = useState({ buildingName: "", buildingNumber: "", totalFloors: 1 });

  const load = async () => {
    const { data } = await api.get("/buildings");
    setBuildings(data);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/buildings", form);
      setForm({ buildingName: "", buildingNumber: "", totalFloors: 1 });
      toast.success("Building created");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create building");
    }
  };

  return (
    <div className="space-y-5 p-4">
      <h1 className="text-2xl font-bold">Manage Buildings</h1>
      <form onSubmit={add} className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-4">
        <input className="rounded border p-2" placeholder="Building Name" value={form.buildingName} onChange={(e) => setForm({ ...form, buildingName: e.target.value })} required />
        <input className="rounded border p-2" placeholder="Building Number" value={form.buildingNumber} onChange={(e) => setForm({ ...form, buildingNumber: e.target.value })} required />
        <input className="rounded border p-2" type="number" min="1" value={form.totalFloors} onChange={(e) => setForm({ ...form, totalFloors: Number(e.target.value) })} required />
        <button className="rounded bg-blue-600 px-3 text-white">Add</button>
      </form>
      <div className="overflow-x-auto rounded-lg border bg-white p-4">
        <table className="w-full text-left text-sm">
          <thead><tr><th>Name</th><th>Number</th><th>Total Floors</th></tr></thead>
          <tbody>{buildings.map((b) => <tr key={b._id} className="border-t"><td>{b.buildingName}</td><td>{b.buildingNumber}</td><td>{b.totalFloors}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBuildingsPage;