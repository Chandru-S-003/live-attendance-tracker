import React from "react";
import { deleteAttendance } from "../services/attendanceService";

const AttendanceTable = ({ data, refreshList }) => {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this attendance record?")) {
      try {
        await deleteAttendance(id);
        refreshList();
        alert("Attendance deleted successfully!");
      } catch (error) {
        alert("Error deleting attendance");
      }
    }
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString();
  };

  if (!data || data.length === 0) {
    return (
      <div
        style={{
          marginTop: "30px",
          textAlign: "center",
          fontSize: "16px",
          color: "#666",
        }}
      >
        No attendance records available.
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: "30px",
        overflowX: "auto",
        borderRadius: "8px",
        boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
      }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          minWidth: "800px",
          backgroundColor: "#fff",
        }}
      >
        <thead style={{ backgroundColor: "#007bff", color: "white" }}>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Student Name</th>
            <th style={thStyle}>Classroom</th>
            <th style={thStyle}>Date & Time</th>
            <th style={thStyle}>Performance Score</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((attendance, index) => (
            <tr
              key={attendance.id}
              style={{
                backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                transition: "background-color 0.3s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#eaf3ff")}
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = index % 2 === 0 ? "#f9f9f9" : "#ffffff")
              }
            >
              <td style={tdStyle}>{attendance.id}</td>
              <td style={tdStyle}>{attendance.studentName}</td>
              <td style={tdStyle}>{attendance.classroom}</td>
              <td style={tdStyle}>{formatDateTime(attendance.attendanceDateTime)}</td>
              <td style={tdStyle}>{attendance.performanceScore}</td>
              <td style={tdStyle}>
                <button
                  onClick={() => handleDelete(attendance.id)}
                  style={deleteBtn}
                >
                  🗑 Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// 🎨 Reusable inline styles
const thStyle = {
  padding: "12px 15px",
  textAlign: "left",
  borderBottom: "2px solid #ddd",
  fontWeight: "600",
};

const tdStyle = {
  padding: "10px 15px",
  borderBottom: "1px solid #ddd",
  color: "#333",
};

const deleteBtn = {
  padding: "6px 12px",
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "14px",
  transition: "background-color 0.3s ease",
};

export default AttendanceTable;
