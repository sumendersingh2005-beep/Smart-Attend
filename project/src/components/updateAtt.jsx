 import React from 'react';
import axios from 'axios';
import { Form, Input, Button, Select, DatePicker } from 'antd';
import './updateAtt.css';
import logo from '../assets/logo.jpg';
import dayjs from 'dayjs';
import { toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const { Option } = Select;

const UpdateAtt = () => {
  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
       
      const response = await axios.put("http://localhost:5000/api/attendence/updateAtt",values);

      toast.success(response?.data?.message || "✅ Attendance updated successfully", {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "✅",
        transition: Slide,
      });

      form.resetFields();
    } catch (error) {
      const errMsg = error?.response?.data?.message || error?.message || "Something went wrong";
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

  return (
    <div className="update-outer">
      <div className="updatecard">
        <h2 className='update-heading'>Update-Attendance</h2>
        <div className="inner-most">
          <br />
          
          <div>
            <img src={logo} alt="logo" className="update-logo" />
          </div>

          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              label="Subject"
              name="subject"
              className="Subject"
              rules={[{ required: true, message: 'Please enter subject' }]}
            >
              <Input id="subj" />
            </Form.Item>

            <Form.Item
              label="Roll Number"
              name="rollNumber"
              className="rollno"
              rules={[{ required: true, message: 'Please enter roll number' }]}
            >
              <Input id="roll" placeholder="35" />
            </Form.Item>

            <Form.Item
              label="Status"
              name="status"
              className="status"
              rules={[{ required: true, message: 'Please select status' }]}
            >
              <Select id="select-status" placeholder="......">
                <Option value="present">Present</Option>
                <Option value="absent">Absent</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Date"
              name="date"
              className="ev-date"
              rules={[{ required: true }]}
            >
              <DatePicker
                className="custom-input"
                style={{ width: '77%', height: '33px' }}
                format="DD-MM-YYYY"
                placeholder="dd-mm-yyyy"
              />
            </Form.Item>

            <Form.Item>
              <Button id="update-btn" htmlType="submit">
                Update-Attendance
              </Button>
            </Form.Item>
          </Form>
          <br />
        </div>
      </div>
    </div>
  );
};

export default UpdateAtt;
