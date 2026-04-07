import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const ManageResourceTypesPage = () => {
  const [types, setTypes] = useState([]);
  const [typeName, setTypeName] = useState("");

  const load = async () => {
    const { data } = await api.get("/resource-types");
    setTypes(data);
  };

  useEffect(() => {
    load();
  }, []);

  const addType = async (e) => {
    e.preventDefault();
    try {
      await api.post("/resource-types", { typeName });
      setTypeName("");
      toast.success("Resource type created");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create type");
    }
  };

  return (
    <div className="space-y-5 p-4">
      <h1 className="text-2xl font-bold">Manage Resource Types</h1>
      <form onSubmit={addType} className="flex gap-2 rounded-lg border bg-white p-4">
        <input className="flex-1 rounded border p-2" placeholder="Type name" value={typeName} onChange={(e) => setTypeName(e.target.value)} required />
        <button className="rounded bg-blue-600 px-4 text-white">Add</button>
      </form>
      <div className="rounded-lg border bg-white p-4">
        <ul className="space-y-2">
          {types.map((type) => <li key={type._id} className="rounded bg-slate-50 p-2">{type.typeName}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default ManageResourceTypesPage;