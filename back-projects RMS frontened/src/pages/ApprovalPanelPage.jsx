import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const ApprovalPanelPage = () => {
  const [bookings, setBookings] = useState([]);

  const load = async () => {
    const { data } = await api.get("/approvals/pending");
    setBookings(data);
  };

  useEffect(() => {
    load();
  }, []);

  const decide = async (id, action) => {
    try {
      await api.patch(`/approvals/${id}`, { action });
      toast.success(`Booking ${action}`);
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Action failed");
    }
  };

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Approval Panel</h1>
      <div className="space-y-3">
        {bookings.map((b) => (
          <div key={b._id} className="rounded-lg border bg-white p-4 shadow-sm">
            <p className="font-medium">{b.resource?.resourceName}</p>
            <p className="text-sm text-slate-600">Requested by {b.user?.name} ({b.user?.email})</p>
            <p className="text-sm">{new Date(b.startDateTime).toLocaleString()} - {new Date(b.endDateTime).toLocaleString()}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => decide(b._id, "approved")} className="rounded bg-green-600 px-3 py-1 text-white">Approve</button>
              <button onClick={() => decide(b._id, "rejected")} className="rounded bg-red-600 px-3 py-1 text-white">Reject</button>
            </div>
          </div>
        ))}
        {!bookings.length && <p className="text-slate-600">No pending bookings.</p>}
      </div>
    </div>
  );
};

export default ApprovalPanelPage;