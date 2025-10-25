import React from "react";

function AboutPage() {
  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8, background: "#f4f6fa" }}>
      <h2 style={{ textAlign: "center" }}>About Live Classroom Attendance</h2>
      <p style={{ fontSize: 18 }}>
        This application helps teachers and students manage classroom attendance efficiently.<br />
        It is built using React and Spring Boot.
      </p>
    </div>
  );
}

export default AboutPage;
