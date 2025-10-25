import React from "react";

function AboutPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e3f2fd, #f1f8e9)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
          padding: "40px 50px",
          maxWidth: "600px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#007bff",
            marginBottom: "20px",
            fontWeight: "600",
            letterSpacing: "0.5px",
          }}
        >
          📘 About Live Classroom Attendance
        </h2>

        <p
          style={{
            color: "#333",
            fontSize: "16px",
            lineHeight: "1.6",
            marginBottom: "20px",
          }}
        >
          The <strong>Live Classroom Attendance</strong> system is designed to help teachers
          efficiently manage attendance, monitor student performance, and track classroom
          participation in real-time.
        </p>

        <p
          style={{
            color: "#444",
            fontSize: "15px",
            lineHeight: "1.6",
          }}
        >
          Built using <strong>React</strong> for the frontend and <strong>Spring Boot</strong> for
          the backend, this project aims to provide a seamless and interactive experience for both
          educators and learners.
        </p>

        <div style={{ marginTop: "25px" }}>
          <button
            onClick={() => (window.location.href = "/")}
            style={{
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              cursor: "pointer",
              fontWeight: "600",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
          >
            🔙 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
