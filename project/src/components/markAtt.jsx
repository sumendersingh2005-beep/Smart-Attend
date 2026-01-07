import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Input, Button, Select, DatePicker } from 'antd';
import './markAtt.css';
import logo from '../assets/logo.jpg';
import { Slide, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const { Option } = Select;

const MarkAtt = () => {
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      const formattedValues = {
        ...values,
        date: values.date.format("DD-MM-YYYY"),
      };

      const otpVerifyRes = await axios.post("http://localhost:5000/api/otp/verify", {
        otp: formattedValues.otp,
      });

      if (!otpVerifyRes.data.success) {
        throw new Error(otpVerifyRes.data.message || "OTP verification failed");
      }

      const markAttRes = await axios.post("http://localhost:5000/api/attendence/markAtt", formattedValues)
        .then((res) => {
          const message = res?.data?.message;
          toast.success(message, {
            position: "top-center",
            autoClose: 4000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            icon: "✅",
            transition: Slide,
          });
        });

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

  const [rollNumber, setRollNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    const fetchFullName = async () => {
      const email = localStorage.getItem("userEmail");
      if (!email) return;

      try {
        const res = await fetch(`http://localhost:5000/api/auth/getUser?email=${email}`);
        const data = await res.json();
        if (res.ok) {
          if (data.rollNumber) setRollNumber(data.rollNumber);
          if (data.phoneNumber) setPhoneNumber(data.phoneNumber);
          form.setFieldsValue({
            rollNumber: data.rollNumber,
            phoneNumber: data.phoneNumber
          });
        }
      } catch (err) {
        console.error("Failed to fetch full name:", err);
      }
    };

    fetchFullName();
  }, []);

  return (
    <div className="mark-outer">
      <div id="markcard">
        <h2 className='mark-heading'>Mark-Attendance</h2>
        <div className="inner-most-mark">
          <br />
          <div>
            <img src={logo} alt="logo" className="mark-logo" />
          </div>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              label="Subject"
              name="subject"
              className="Subject"
              rules={[{ required: true, message: 'Please enter subject' }]}
            >
              <Input id="subj-mark" />
            </Form.Item>

            <Form.Item
              label="Roll Number"
              name="rollNumber"
              className="rollno"
              rules={[
                { required: true, message: 'Please enter roll number' },
                { pattern: /^\d{11}$/, message: 'Roll number must be exactly 11 digits' },
              ]}
            >
              <Input id="roll-mark" placeholder="22015103077" />
            </Form.Item>

            <Form.Item
              label="Date"
              name="date"
              className="ev-date"
              rules={[{ required: true }]}
            >
              <DatePicker
                className="custom-input"
                style={{ width: '80%', height: '33px' }}
                format="DD-MM-YY"
                placeholder="dd-mm-yy"
              />
            </Form.Item>

            <Form.Item
              label="Status"
              name="status"
              className="status-mark"
              rules={[{ required: true, message: 'Please select status' }]}
            >
              <Select id="select-status-mark" placeholder="......">
                <Option value="present">Present</Option>
                <Option value="absent">Absent</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Phone Number"
              name="phoneNumber"
              className="phnno"
              rules={[{ required: true, message: 'Please enter phone number' }]}
            >
              <Input id="phnno-mark" placeholder="9805938798" />
            </Form.Item>

            <Form.Item
              label="OTP"
              name="otp"
              className="otp"
              rules={[{ required: true, message: 'Please enter OTP' }]}
            >
              <Input id="otp" />
            </Form.Item>

            <Form.Item>
              <Button id="mark-btn" htmlType="submit">
                Mark-Attendence
              </Button>
            </Form.Item>
          </Form>
          <br />
        </div>
      </div>
    </div>
  );
};

export default MarkAtt;
