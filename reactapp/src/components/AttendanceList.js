import React, { useState, useEffect } from 'react';
import { getAllAttendance, getAttendanceByClassroom, getAttendanceSortedByDate } from '../services/attendanceService';
import AttendanceTable from './AttendanceTable';
import AttendanceForm from './AttendanceForm';

const AttendanceList = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [classroomFilter, setClassroomFilter] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchAllAttendance = async () => {
    setLoading(true);
    try {
      const response = await getAllAttendance();
      setAttendanceData(response.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    if (!classroomFilter.trim()) {
      fetchAllAttendance();
      return;
    }

    setLoading(true);
    try {
      const response = await getAttendanceByClassroom(classroomFilter);
      setAttendanceData(response.data);
    } catch (error) {
      console.error('Error filtering attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setClassroomFilter('');
    fetchAllAttendance();
  };

  const handleSortByDate = async () => {
    setLoading(true);
    try {
      const response = await getAttendanceSortedByDate();
      setAttendanceData(response.data);
    } catch (error) {
      console.error('Error sorting attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAttendance();
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e3f2fd, #f1f8e9)',
      padding: '40px 20px',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
        padding: '30px 40px'
      }}>
        <h1 style={{
          textAlign: 'center',
          color: '#007bff',
          marginBottom: '30px',
          fontWeight: '600',
          letterSpacing: '0.5px'
        }}>
          🎓 Live Classroom Attendance & Performance Tracker
        </h1>

        {/* Attendance Form */}
        <AttendanceForm refreshList={fetchAllAttendance} />

        {/* Filter, Reset, Sort controls */}
        <div style={{
          marginBottom: '25px',
          marginTop: '20px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <input
            type="text"
            placeholder="🔍 Filter by Classroom"
            value={classroomFilter}
            onChange={(e) => setClassroomFilter(e.target.value)}
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              width: '230px',
              fontSize: '15px',
              outline: 'none'
            }}
          />
          <button
            onClick={handleFilter}
            style={buttonStyle('#28a745')}
          >
            Filter
          </button>
          <button
            onClick={handleReset}
            style={buttonStyle('#6c757d')}
          >
            Reset
          </button>
          <button
            onClick={handleSortByDate}
            style={buttonStyle('#17a2b8')}
          >
            Sort by Date
          </button>
        </div>

        {/* Table or Loading */}
        {loading ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#555',
            fontSize: '18px'
          }}>
            ⏳ Loading attendance records...
          </div>
        ) : (
          <AttendanceTable data={attendanceData} refreshList={fetchAllAttendance} />
        )}
      </div>
    </div>
  );
};

// 🎨 Reusable button style with hover
const buttonStyle = (bgColor) => ({
  padding: '10px 18px',
  backgroundColor: bgColor,
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'background-color 0.3s ease',
  fontWeight: '500'
});

export default AttendanceList;
