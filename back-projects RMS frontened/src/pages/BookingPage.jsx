import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const BookingPage = () => {
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({ resource: "", startDateTime: "", endDateTime: "" });
  const [available, setAvailable] = useState(null);

  useEffect(() => {
    api.get("/resources").then((res) => setResources(res.data));
  }, []);

  const checkAvailability = async () => {
    if (!form.resource || !form.startDateTime || !form.endDateTime) return;
    try {
      const { data } = await api.get("/bookings/availability", { params: { resourceId: form.resource, startDateTime: form.startDateTime, endDateTime: form.endDateTime } });
      setAvailable(data.available);
    } catch {
      setAvailable(null);
    }
  };

  const submitBooking = async (e) => {
    e.preventDefault();
    try {
      await api.post("/bookings", form);
      toast.success("Booking submitted. Status: Pending");
      setForm({ resource: "", startDateTime: "", endDateTime: "" });
      setAvailable(null);
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="space-y-5 p-4">
      <h1 className="text-2xl font-bold">Booking Page</h1>
      <form onSubmit={submitBooking} className="grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-2">
        <select className="rounded border p-2 md:col-span-2" value={form.resource} onChange={(e) => setForm({ ...form, resource: e.target.value })} required>
          <option value="">Select Resource</option>
          {resources.map((r) => <option key={r._id} value={r._id}>{r.resourceName}</option>)}
        </select>
        <input className="rounded border p-2" type="datetime-local" value={form.startDateTime} onChange={(e) => setForm({ ...form, startDateTime: e.target.value })} required />
        <input className="rounded border p-2" type="datetime-local" value={form.endDateTime} onChange={(e) => setForm({ ...form, endDateTime: e.target.value })} required />
        <button type="button" onClick={checkAvailability} className="rounded bg-slate-700 py-2 text-white">Check Availability</button>
        <button className="rounded bg-blue-600 py-2 text-white">Submit Booking</button>
      </form>
      {available !== null && (
        <p className={`font-medium ${available ? "text-green-600" : "text-red-600"}`}>
          {available ? "Resource is available" : "Resource is not available"}
        </p>
      )}
    </div>
  );
};

export default BookingPage;