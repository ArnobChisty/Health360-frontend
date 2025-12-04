import { useEffect, useState } from "react";
import { API } from "../api/api";

export default function DoctorDashboard() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    API.get("/doctor/alerts", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setAlerts(res.data.alerts));
  }, []);

  return (
    <div>
      <h1>Doctor Dashboard</h1>

      <h3>All Patient Alerts</h3>
      <pre>{JSON.stringify(alerts, null, 2)}</pre>
    </div>
  );
}
