import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import AttendanceList from "../components/AttendanceList";
import AttendanceTable from "../components/AttendanceTable";
import AttendanceForm from "../components/AttendanceForm";
import App from "../App";

jest.mock("../services/attendanceService", () => ({
  getAllAttendance: jest.fn(),
  getAttendanceByClassroom: jest.fn(),
  getAttendanceSortedByDate: jest.fn(),
  addAttendance: jest.fn(),
  deleteAttendance: jest.fn(),
}));

import {
  getAllAttendance,
  getAttendanceByClassroom,
  getAttendanceSortedByDate,
  addAttendance,
  deleteAttendance,
} from "../services/attendanceService";

describe("Attendance Management React App - 10 Stable Tests", () => {
  const mockAttendance = [
    {
      id: 1,
      studentName: "John Doe",
      classroom: "Math-101",
      performanceScore: 85,
      attendanceDateTime: "2025-09-05T10:00:00Z",
    },
    {
      id: 2,
      studentName: "Jane Smith",
      classroom: "Science-201",
      performanceScore: 92,
      attendanceDateTime: "2025-09-05T11:00:00Z",
    },
    {
      id: 3,
      studentName: "Bob Johnson",
      classroom: "Math-101",
      performanceScore: 78,
      attendanceDateTime: "2025-09-05T12:00:00Z",
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(window, "confirm").mockImplementation(() => true);
    jest.spyOn(window, "alert").mockImplementation(() => {});
  });

  test("renders_home_and_attendance_tracker_title", async () => {
    getAllAttendance.mockResolvedValueOnce({ data: [] });
    render(<AttendanceList />);
    expect(
      await screen.findByText("Live Classroom Attendance & Performance Tracker")
    ).toBeInTheDocument();
  });

  test("duplicate_test_attendance_table_headers_display", async () => {
    const mockRefresh = jest.fn();
    render(<AttendanceTable data={[]} refreshList={mockRefresh} />);
    
    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("Student Name")).toBeInTheDocument();
    expect(screen.getByText("Classroom")).toBeInTheDocument();
    expect(screen.getByText("Date & Time")).toBeInTheDocument();
    expect(screen.getByText("Performance Score")).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
  });

  test("duplicate_test_filter_controls_render", async () => {
    getAllAttendance.mockResolvedValueOnce({ data: [] });
    render(<AttendanceList />);
    
    expect(await screen.findByPlaceholderText("Filter by Classroom")).toBeInTheDocument();
    expect(screen.getByText("Filter")).toBeInTheDocument();
    expect(screen.getByText("Reset")).toBeInTheDocument();
    expect(screen.getByText("Sort by Date")).toBeInTheDocument();
  });

  test("attendance_form_renders_with_all_fields", async () => {
    const mockRefresh = jest.fn();
    render(<AttendanceForm refreshList={mockRefresh} />);
    
    expect(screen.getByPlaceholderText("Student Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Classroom")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Performance Score")).toBeInTheDocument();
    expect(screen.getByText("Add Attendance")).toBeInTheDocument();
  });

 

  test("displays_empty_state_when_no_attendance_available", async () => {
    const mockRefresh = jest.fn();
    render(<AttendanceTable data={[]} refreshList={mockRefresh} />);
    
    await waitFor(() => {
      const rows = screen.queryAllByRole("row");
      expect(rows.length).toBe(1); // only header row
    });
  });

  test("filter_by_classroom_functionality", async () => {
    getAllAttendance.mockResolvedValueOnce({ data: mockAttendance });
    getAttendanceByClassroom.mockResolvedValueOnce({ 
      data: mockAttendance.filter(att => att.classroom === "Math-101") 
    });
    
    render(<AttendanceList />);
    
    // Wait for initial load
    await screen.findByText("Live Classroom Attendance & Performance Tracker");
    
    // Enter classroom filter
    const filterInput = screen.getByPlaceholderText("Filter by Classroom");
    fireEvent.change(filterInput, { target: { value: "Math-101" } });
    
    // Click filter button
    const filterButton = screen.getByText("Filter");
    fireEvent.click(filterButton);
    
    await waitFor(() => {
      expect(getAttendanceByClassroom).toHaveBeenCalledWith("Math-101");
    });
  });

  test("delete_attendance_removes_record", async () => {
    const mockRefresh = jest.fn();
    deleteAttendance.mockResolvedValueOnce({});
    
    render(<AttendanceTable data={mockAttendance} refreshList={mockRefresh} />);
    
    // Find delete buttons and click the first one
    const deleteButtons = screen.getAllByText("Delete");
    expect(deleteButtons.length).toBe(3); // Should have 3 delete buttons for 3 records
    
    fireEvent.click(deleteButtons[0]);
    
    await waitFor(() => {
      expect(deleteAttendance).toHaveBeenCalledWith(1);
      expect(mockRefresh).toHaveBeenCalled();
    });
  });

  test("sort_by_date_button_fetches_sorted_attendance", async () => {
    getAllAttendance.mockResolvedValueOnce({ data: [] });
    getAttendanceSortedByDate.mockResolvedValueOnce({ data: mockAttendance });
    
    render(<AttendanceList />);
    
    // Wait for initial load
    await screen.findByText("Live Classroom Attendance & Performance Tracker");
    
    // Click sort by date button
    const sortButton = screen.getByText("Sort by Date");
    fireEvent.click(sortButton);
    
    await waitFor(() => {
      expect(getAttendanceSortedByDate).toHaveBeenCalledTimes(1);
    });
  });

  test("reset_button_fetches_all_attendance", async () => {
    getAllAttendance.mockResolvedValueOnce({ data: [] });
    getAllAttendance.mockResolvedValueOnce({ data: mockAttendance });
    
    render(<AttendanceList />);
    
    // Wait for initial load
    await screen.findByText("Live Classroom Attendance & Performance Tracker");
    
    // Click reset button
    const resetButton = screen.getByText("Reset");
    fireEvent.click(resetButton);
    
    await waitFor(() => {
      expect(getAllAttendance).toHaveBeenCalledTimes(2);
    });
  });

  test("app_component_renders_attendance_list", async () => {
    getAllAttendance.mockResolvedValueOnce({ data: [] });
    render(<App />);
    
    expect(
      await screen.findByText("Live Classroom Attendance & Performance Tracker")
    ).toBeInTheDocument();
  });
});