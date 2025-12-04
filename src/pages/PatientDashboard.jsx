import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PatientDashboard() {
  const [vitals, setVitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    systolic: "",
    diastolic: "",
    glucose: "",
    weight: "",
    heart_rate: "",
    symptom: "",
  });

  const token = localStorage.getItem("token");

  // -----------------------------------------
  // FETCH PATIENT VITAL HISTORY
  // -----------------------------------------
  const loadVitals = () => {
    axios
      .get("http://127.0.0.1:8000/patient/vitals/history", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setVitals(res.data.vitals);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadVitals();
  }, []);

  // -----------------------------------------
  // HANDLE FORM UPDATE
  // -----------------------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // -----------------------------------------
  // SUBMIT NEW VITALS TO BACKEND
  // -----------------------------------------
  const submitVitals = (e) => {
    e.preventDefault();

    axios
      .post("http://127.0.0.1:8000/patient/vitals", form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        alert("Vitals submitted successfully!");

        // Reload history
        loadVitals();

        // Reset form
        setForm({
          systolic: "",
          diastolic: "",
          glucose: "",
          weight: "",
          heart_rate: "",
          symptom: "",
        });
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to submit vitals");
      });
  };

  if (loading) return <h2 style={{ color: "white" }}>Loading...</h2>;

  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h1>Patient Dashboard</h1>
      <hr />

      {/* ----------------------------------------
          FORM TO SUBMIT NEW VITALS
      -----------------------------------------*/}
      <h2>Submit New Vitals</h2>

      <form
        onSubmit={submitVitals}
        style={{ marginBottom: "30px", maxWidth: "350px" }}
      >
        {[
          "systolic",
          "diastolic",
          "glucose",
          "weight",
          "heart_rate",
          "symptom",
        ].map((field) => (
          <div key={field} style={{ marginBottom: "10px" }}>
            <label>{field.replace("_", " ").toUpperCase()}</label>
            <input
              type="text"
              name={field}
              value={form[field]}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                marginTop: "5px",
                borderRadius: "5px",
              }}
            />
          </div>
        ))}

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#4caf50",
            border: "none",
            borderRadius: "8px",
            marginTop: "10px",
            color: "white",
            cursor: "pointer",
          }}
        >
          Submit Vitals
        </button>
      </form>

      {/* ----------------------------------------
          VITALS HISTORY
      -----------------------------------------*/}
      <h2>Your Vitals History</h2>

      {vitals.length === 0 ? (
        <p>No vitals recorded yet.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
          {vitals.map((v) => (
            <div
              key={v.id}
              style={{
                background: "#1f1f1f",
                padding: "15px",
                borderRadius: "10px",
                width: "300px",
                border: "1px solid #333",
              }}
            >
              <h3>Record #{v.id}</h3>
              <p><b>Systolic:</b> {v.systolic}</p>
              <p><b>Diastolic:</b> {v.diastolic}</p>
              <p><b>Glucose:</b> {v.glucose}</p>
              <p><b>Weight:</b> {v.weight}</p>
              <p><b>Heart Rate:</b> {v.heart_rate}</p>
              <p><b>Symptom:</b> {v.symptom}</p>

              <p>
                <b>Alert:</b>{" "}
                <span
                  style={{
                    color:
                      v.alert_level === "critical"
                        ? "red"
                        : v.alert_level === "warning"
                        ? "orange"
                        : "lightgreen",
                  }}
                >
                  {v.alert_level.toUpperCase()}
                </span>
              </p>

              <small>Time: {v.created_at}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
