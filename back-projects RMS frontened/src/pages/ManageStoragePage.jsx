import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const ManageStoragePage = () => {
  const [resources, setResources] = useState([]);
  const [cupboards, setCupboards] = useState([]);
  const [shelves, setShelves] = useState([]);
  const [cupboardForm, setCupboardForm] = useState({ resource: "", cupboardName: "", totalShelves: 1 });
  const [shelfForm, setShelfForm] = useState({ cupboard: "", shelfNumber: 1, capacity: 0, description: "" });

  const load = async () => {
    const [r, c, s] = await Promise.all([api.get("/resources"), api.get("/storage/cupboards"), api.get("/storage/shelves")]);
    setResources(r.data);
    setCupboards(c.data);
    setShelves(s.data);
  };

  useEffect(() => {
    load();
  }, []);

  const addCupboard = async (e) => {
    e.preventDefault();
    try {
      await api.post("/storage/cupboards", cupboardForm);
      toast.success("Cupboard added");
      setCupboardForm({ resource: "", cupboardName: "", totalShelves: 1 });
      load();
    } catch {
      toast.error("Failed to add cupboard");
    }
  };

  const addShelf = async (e) => {
    e.preventDefault();
    try {
      await api.post("/storage/shelves", shelfForm);
      toast.success("Shelf added");
      setShelfForm({ cupboard: "", shelfNumber: 1, capacity: 0, description: "" });
      load();
    } catch {
      toast.error("Failed to add shelf");
    }
  };

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-2xl font-bold">Cupboards and Shelves</h1>

      <form onSubmit={addCupboard} className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-4">
        <select className="rounded border p-2" value={cupboardForm.resource} onChange={(e) => setCupboardForm({ ...cupboardForm, resource: e.target.value })} required>
          <option value="">Resource</option>
          {resources.map((r) => <option key={r._id} value={r._id}>{r.resourceName}</option>)}
        </select>
        <input className="rounded border p-2" placeholder="Cupboard Name" value={cupboardForm.cupboardName} onChange={(e) => setCupboardForm({ ...cupboardForm, cupboardName: e.target.value })} required />
        <input className="rounded border p-2" type="number" min="1" value={cupboardForm.totalShelves} onChange={(e) => setCupboardForm({ ...cupboardForm, totalShelves: Number(e.target.value) })} required />
        <button className="rounded bg-blue-600 text-white">Add Cupboard</button>
      </form>

      <form onSubmit={addShelf} className="grid gap-2 rounded-lg border bg-white p-4 md:grid-cols-5">
        <select className="rounded border p-2" value={shelfForm.cupboard} onChange={(e) => setShelfForm({ ...shelfForm, cupboard: e.target.value })} required>
          <option value="">Cupboard</option>
          {cupboards.map((c) => <option key={c._id} value={c._id}>{c.cupboardName}</option>)}
        </select>
        <input className="rounded border p-2" type="number" min="1" value={shelfForm.shelfNumber} onChange={(e) => setShelfForm({ ...shelfForm, shelfNumber: Number(e.target.value) })} required />
        <input className="rounded border p-2" type="number" min="0" value={shelfForm.capacity} onChange={(e) => setShelfForm({ ...shelfForm, capacity: Number(e.target.value) })} required />
        <input className="rounded border p-2" placeholder="Description" value={shelfForm.description} onChange={(e) => setShelfForm({ ...shelfForm, description: e.target.value })} />
        <button className="rounded bg-slate-700 text-white">Add Shelf</button>
      </form>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border bg-white p-4">
          <h2 className="mb-2 font-semibold">Cupboards</h2>
          <ul className="space-y-1 text-sm">{cupboards.map((c) => <li key={c._id}>{c.cupboardName} ({c.resource?.resourceName})</li>)}</ul>
        </div>
        <div className="rounded-lg border bg-white p-4">
          <h2 className="mb-2 font-semibold">Shelves</h2>
          <ul className="space-y-1 text-sm">{shelves.map((s) => <li key={s._id}>Cupboard: {s.cupboard?.cupboardName} - Shelf {s.shelfNumber} - Cap {s.capacity}</li>)}</ul>
        </div>
      </div>
    </div>
  );
};

export default ManageStoragePage;