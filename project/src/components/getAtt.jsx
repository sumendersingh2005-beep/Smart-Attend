import React, { useState } from 'react';
import axios from 'axios';
import { Form, Input, Button } from 'antd';
import './getAtt.css';
import logo from '../assets/logo.jpg';
import Record from './record';
import { toast, ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const GetAtt = () => {
  const [form] = Form.useForm();
  const [showOverlay, setShowOverlay] = useState(false);
  const [records, setRecords] = useState([]);

  const handleSubmit = async (values) => {
    try {
      const response = await axios.get("http://localhost:5000/api/attendence/getAtt", {
        params: values
      });
      setRecords(response.data);
      console.log(response.data);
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
      <div id="get-card">
        <h2 className='card-heading'>Get-Attendance</h2>
        <div className="inner-most-get">
          <div>
            <img src={logo} alt="logo" className="get-logo" />
          </div>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              label="Subject"
              name="subject"
              className="Subject"
              rules={[{ required: true }]}
            >
              <Input id="subj-get" />
            </Form.Item>

            <Form.Item
              label="Roll Number"
              name="rollNumber"
              className="rollno"
              rules={[{ required: true }]}
            >
              <Input id="roll-get" />
            </Form.Item>

            <Form.Item>
              <Button id="get-btn" htmlType="submit">
                Get-Attendence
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

export default GetAtt;
