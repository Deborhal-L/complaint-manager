import React, { useState } from "react";
import API from "../services/api";

function ComplaintForm({ refresh }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  // ✅ FIXED handleChange
  const handleChange = (e) => {
    const { name, value } = e.target;

    console.log(name, value); // 🔥 DEBUG (see if input works)

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitComplaint = async (e) => {
    e.preventDefault();

    console.log("Sending data:", form); // 🔥 DEBUG

    try {
      await API.post("/complaint/create", form);

      setForm({
        title: "",
        description: "",
        status: "Pending",
      });

      refresh();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>Create Complaint</h2>

      <form onSubmit={submitComplaint}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ComplaintForm;
