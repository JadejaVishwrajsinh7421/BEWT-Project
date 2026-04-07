import { useEffect, useState } from "react";
import api from "../api/client";

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/bookings/mine").then((res) => setBookings(res.data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">My Bookings</h1>
      <div className="overflow-x-auto rounded-lg border bg-white p-4">
        <table className="w-full text-left text-sm">
          <thead><tr><th>Resource</th><th>Start</th><th>End</th><th>Status</th><th>Approver</th></tr></thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id} className="border-t">
                <td>{b.resource?.resourceName}</td>
                <td>{new Date(b.startDateTime).toLocaleString()}</td>
                <td>{new Date(b.endDateTime).toLocaleString()}</td>
                <td className="capitalize">{b.status}</td>
                <td>{b.approver?.name || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyBookingsPage;