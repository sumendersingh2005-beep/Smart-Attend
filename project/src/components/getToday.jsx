import React, { useState } from 'react';
import axios from 'axios';
import dayjs from 'dayjs'; // ✅ Import dayjs for date formatting
import { Form, Input, Button, DatePicker } from 'antd';
import './getToday.css';
import logo from '../assets/logo.jpg';
import Record from './record-today';
import { toast, ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const GetToday = () => {
  const [form] = Form.useForm();
  const [showOverlay, setShowOverlay] = useState(false);
  const [records, setRecords] = useState([]);

  const handleSubmit = async (values) => {
    try {
      // ✅ Format date to 'DD-MM-YYYY'
      const formattedValues = {
        ...values,
        date: values.date ? dayjs(values.date).format('DD-MM-YYYY') : undefined,
      };

      const response = await axios.get("http://localhost:5000/api/attendence/getAttToday", {
        params: formattedValues
      });

      setRecords(response.data); 
      setShowOverlay(true);
      form.resetFields();
    } catch (error) {
          const errMsg =
            error?.response?.data?.message ||
            error?.message ||
            "Something went wrong";
          toast.error(errMsg, {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            icon: "❌",
            transition: Slide,
          });
        }
  };

  const handleCloseOverlay = () => {
    setShowOverlay(false);
    setRecords([]);
  };

  return (
    <div className="get-outer">
      <div id="get-today-card">
        <h2 className='update-headig'>Today's-Attendance</h2>
        <div className="inner-most-get">
          <div>
            <img src={logo} alt="logo" className="get-logo" />
          </div>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              label="Subject"
              name="subject"
              className="Subject"
              rules={[{ required: true, message: "Please enter subject" }]}
            >
              <Input id="subj-get" />
            </Form.Item>

            <Form.Item
              label="Date"
              name="date"
              className="ev-date"
              rules={[{ required: true, message: "Please select a date" }]}
            >
              <DatePicker
                className="custom-input"
                style={{ width: '79%', height: '33px' }}
                format="DD-MM-YYYY" // for display only
                placeholder="dd-mm-yyyy"
              />
            </Form.Item>

            <Form.Item>
              <Button id="get-btn" htmlType="submit">
                Get-Today
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>

      {showOverlay && (
        <div className="overlay">
          <div className="overlay-content">
            <span className="close-btn" onClick={handleCloseOverlay}>×</span>
            <Record data={records} />
          </div>
        </div>
      )}
    </div>
  );
};

export default GetToday;
