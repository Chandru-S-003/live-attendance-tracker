import axios from 'axios';

const API_BASE_URL = `${process.env.REACT_APP_API_URL}/api/attendance`;

export const getAllAttendance = () => {
  return axios.get(`${API_BASE_URL}/all`);
};

export const getAttendanceByClassroom = (classroom) => {
  return axios.get(`${API_BASE_URL}/byClassroom`, {
    params: { classroom }
  });
};

export const getAttendanceSortedByDate = () => {
  return axios.get(`${API_BASE_URL}/sortedByDate`);
};

export const addAttendance = (attendanceData) => {
  return axios.post(`${API_BASE_URL}/add`, attendanceData);
};

export const deleteAttendance = (id) => {
  return axios.delete(`${API_BASE_URL}/${id}`);
};