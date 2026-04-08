import React from "react";
import API from "../services/api";

function ComplaintList({ complaints, refresh }) {
  const deleteComplaint = async (id) => {
    await API.delete(`/complaint/delete?id=${id}`);
    refresh();
  };

  return (
    <div className="list-container">
      <h2 style={{ color: "white" }}>Complaints</h2>

      {complaints.length === 0 ? (
        <p style={{ color: "white" }}>No complaints found</p>
      ) : (
        <div className="card-grid">
          {complaints.map((c) => (
            <div key={c.id} className="card">
              <h3>{c.title}</h3>
              <p>{c.description}</p>

              <p>
                <b>Status:</b>{" "}
                <span className={`status ${c.status.replace(" ", "")}`}>
                  {c.status}
                </span>
              </p>

              <button onClick={() => deleteComplaint(c.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ComplaintList;
