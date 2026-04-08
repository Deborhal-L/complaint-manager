import React, { useEffect, useState } from "react";
import API from "./services/api";
import ComplaintForm from "./components/ComplaintForm";
import ComplaintList from "./components/ComplaintList";
import "./App.css";
function App() {
  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {
    try {
      const res = await API.get("/complaints");
      setComplaints(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="container">
      <h1>📝 Complaint Management Dashboard</h1>

      <ComplaintForm refresh={fetchComplaints} />

      <ComplaintList complaints={complaints} refresh={fetchComplaints} />
    </div>
  );
}

export default App;
