import React from "react";
import axios from "axios";
import DynamicTable from "./DynamicTable";
import "./record.css";
import "./recordMessage.css";
import { toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Record = ({ data }) => {
  const { students = [], subject = "", totalSessions = 0 } = data;

  const columns = [
    { label: "Name", key: "name" },
    { label: "Subject", key: "subject" },
    { label: "Roll Number", key: "rollNumber" },
    { label: "Phone Number", key: "phoneNumber" },
    { label: "Total Present", key: "totalPresent" },
    { label: "Attendance %", key: "percentage" },
  ];

  const handleSendMessageToAll = async () => {
    if (!students.length) {
      toast.warning("⚠ No students available", {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "⚠",
        transition: Slide,
      });
      return;
    }

    // Show loading toast
    const toastId = toast.loading("📤 Sending WhatsApp messages...", {
      position: "top-center",
      closeOnClick: false,
      draggable: false,
      transition: Slide,
    });

    try {
      const response = await axios.post(
        "http://localhost:5000/api/msg/send-whatsapp-all",
        { students }
      );

      // Success toast with backend message
      toast.update(toastId, {
        render: response.data.message || "✅ Messages sent successfully",
        type: "success",
        isLoading: false,
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "✅",
        transition: Slide,
      });
    } catch (error) {
      console.error("Message Error:", error);

      const errMsg =
        error?.response?.data?.message || "❌ Failed to send WhatsApp messages";

      // Error toast
      toast.update(toastId, {
        render: errMsg,
        type: "error",
        isLoading: false,
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "❌",
        transition: Slide,
      });
    }
  };

  return (
    <div className="demo-wrapper">
      <div className="heading-container">
        <h2 className="heading">
          📊 Attendance Record for <span>{subject}</span>
          {totalSessions > 0 && ` (Total Lectures: ${totalSessions})`}
        </h2>
      </div>

      {/* Bulk message button */}
      <div className="bulk-btn-container">
        <button className="bulk-msg-btn" onClick={handleSendMessageToAll}>
          ᯓ➤ Send WhatsApp Message
        </button>
      </div>

      {/* Attendance table */}
      <div className="table-section">
        <DynamicTable columns={columns} cdata={students} />
      </div>
    </div>
  );
};

export default Record;
