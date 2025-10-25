import React, { useState } from 'react';
import { addAttendance } from '../services/attendanceService';

const AttendanceForm = ({ refreshList }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    classroom: '',
    performanceScore: '',
    attendanceDateTime: new Date().toISOString().slice(0, 16)
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addAttendance({
        ...formData,
        performanceScore: parseFloat(formData.performanceScore)
      });
      setFormData({
        studentName: '',
        classroom: '',
        performanceScore: '',
        attendanceDateTime: new Date().toISOString().slice(0, 16)
      });
      refreshList();
      alert('Attendance added successfully!');
    } catch (error) {
      alert('Error adding attendance');
    }
  };

  return (
    <div style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <h3>Add New Attendance</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={formData.studentName}
            onChange={handleChange}
            required
            style={{ padding: '8px', marginRight: '10px', width: '200px' }}
          />
          <input
            type="text"
            name="classroom"
            placeholder="Classroom"
            value={formData.classroom}
            onChange={handleChange}
            required
            style={{ padding: '8px', marginRight: '10px', width: '200px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="number"
            name="performanceScore"
            placeholder="Performance Score"
            value={formData.performanceScore}
            onChange={handleChange}
            required
            min="0"
            max="100"
            step="0.1"
            style={{ padding: '8px', marginRight: '10px', width: '200px' }}
          />
          <input
            type="datetime-local"
            name="attendanceDateTime"
            value={formData.attendanceDateTime}
            onChange={handleChange}
            required
            style={{ padding: '8px', marginRight: '10px', width: '200px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '3px' }}>
          Add Attendance
        </button>
      </form>
    </div>
  );
};

export default AttendanceForm;