import { useEffect, useState } from "react";
import api from "../api/client";

const ReportsPage = () => {
  const [resourceWise, setResourceWise] = useState([]);
  const [typeUsage, setTypeUsage] = useState([]);
  const [maintenanceHistory, setMaintenanceHistory] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [r1, r2, r3] = await Promise.all([
        api.get("/reports/resource-wise"),
        api.get("/reports/resource-type-usage"),
        api.get("/reports/maintenance-history")
      ]);
      setResourceWise(r1.data);
      setTypeUsage(r2.data);
      setMaintenanceHistory(r3.data);
    };
    load();
  }, []);

  return (
    <div className="space-y-6 p-4">
      <h1 className="text-2xl font-bold">Reports</h1>

      <section className="rounded-lg border bg-white p-4">
        <h2 className="mb-2 font-semibold">Resource-wise Booking Report</h2>
        <ul className="list-disc pl-5 text-sm">
          {resourceWise.map((r) => <li key={r.resourceId}>{r.resourceName}: {r.totalBookings}</li>)}
        </ul>
      </section>

      <section className="rounded-lg border bg-white p-4">
        <h2 className="mb-2 font-semibold">Resource Type Usage Report</h2>
        <ul className="list-disc pl-5 text-sm">
          {typeUsage.map((r, idx) => <li key={`${r.resourceType}-${idx}`}>{r.resourceType}: {r.usageCount}</li>)}
        </ul>
      </section>

      <section className="rounded-lg border bg-white p-4">
        <h2 className="mb-2 font-semibold">Maintenance History Report</h2>
        <div className="space-y-2 text-sm">
          {maintenanceHistory.map((m) => (
            <div key={m._id} className="rounded bg-slate-50 p-2">
              {m.resource?.resourceName} - {m.maintenanceType} - {m.status}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ReportsPage;