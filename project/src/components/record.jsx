import React from 'react';
import DynamicTable from './DynamicTable';
import './record.css';

const Record = ({ data }) => {
  console.log("Record Data", data);

  const { record = [], totalPresent, totalAbsent, totalSessions, percentage } = data;

  const columns = [
    { label: "ID", key: "_id" },
    { label: "Subject", key: "subject" },
    { label: "RollNumber", key: "rollNumber" },
    { label: "Date", key: "date" },
    { label: "Status", key: "status" },
    { label: "PhoneNumber", key: "phoneNumber" },
  ];

  return (
    <div className="demo-wrapper">
      <h2>Attendance Record</h2>
      <div className="summary-box">
        <div className="summary-item">✅ <strong>Total Present:</strong> {totalPresent}</div>
        <div className="summary-item">❌ <strong>Total Absent:</strong> {totalAbsent}</div>
        <div className="summary-item">📅 <strong>Total Lectures:</strong> {totalSessions}</div>
        <div className="summary-item">📊 <strong>Attendance %:</strong> {percentage}</div>
      </div>
      <div className="table-section">
        <DynamicTable columns={columns} cdata={record} />
      </div>
    </div>
  );
};

export default Record;
