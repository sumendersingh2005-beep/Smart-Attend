import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { Form, Input, Button } from 'antd';
import './deleteEvent.css';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const DeleteEvent = () => {
  const [form] = Form.useForm();
    const [data, setData] = useState(""); 
const deleteEvent = async () => {
  try {
    const values = await form.validateFields(); 
    const response = await axios.delete("http://localhost:5000/api/events/deleteE", {
      params: { name: values.eventName }
    });

    const message = response?.data?.message;
    setData(message);
    console.log("Result: ", message);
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
    form.resetFields();
  } catch (error) {
    const errMsg = error?.response?.data?.message || "Something went wrong";
    setData(errMsg);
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
    <div className="outer">
      <Form form={form}>
      <div className='head-div'>
          <div>
            <h2 className='card-head'>Delete-Event</h2>
          </div>
        </div>
        <Form.Item
          name="eventName"
          rules={[{ required: true, message: 'Please enter the event name to delete' }]}
        >
          <Input className="del-ev" placeholder="Event Name" />
        </Form.Item>

        <Form.Item>
          <Button onClick={deleteEvent} id="del-ev-btn">
            Delete Event
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default DeleteEvent;
