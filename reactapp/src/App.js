
import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import AboutPage from './components/AboutPage';
import AttendanceList from './components/AttendanceList';
import AttendanceForm from './components/AttendanceForm';

const navBtnStyle = {
  padding: '10px 20px',
  margin: '0 10px',
  background: '#1976d2',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '16px',
};

function App() {
  const [page, setPage] = useState('login');

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f4f6fa', minHeight: '100vh' }}>
      <nav style={{ padding: '20px', textAlign: 'center', background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <button style={navBtnStyle} onClick={() => setPage('login')}>Login</button>
        <button style={navBtnStyle} onClick={() => setPage('about')}>About</button>
        <button style={navBtnStyle} onClick={() => setPage('attendance')}>Attendance</button>
      </nav>
      <div style={{ maxWidth: 900, margin: '30px auto', padding: 20 }}>
        {page === 'login' && <LoginPage />}
        {page === 'about' && <AboutPage />}
        {page === 'attendance' && (
          <>
            <AttendanceForm refreshList={() => {}} />
            <AttendanceList />
          </>
        )}
      </div>
    </div>
  );
}

export default App;