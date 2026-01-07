import React from 'react';
import { useState } from 'react';
import axios from 'axios';
import { Form, Input, Button, DatePicker, TimePicker } from 'antd';
import './addEvent.css';
import { toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const { TextArea } = Input;

const AddEvent = ({onEventAdded}) => {
  const [form] = Form.useForm();
  const [data, setData] = useState("");

  const handleSubmit = async (values) => {
    try {
      const payload = {
  ...values,
  date: values.date.format("DD-MM-YYYY"),    
  time: values.time.format("h:mm A")           
};
      const response = await axios.post("http://localhost:5000/api/events/addE", payload)
        .then((res) => {
          const message = (res?.data?.message);
          setData(message);
          console.log("Result: ", res?.data?.message);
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
      if (onEventAdded) onEventAdded();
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
    <div className="add-event-outer">
      <div id="add-event-card">
        <div className='heading-div'>
          <div>
            <h2 className='card-heading'>Add-Event</h2>
          </div>
        </div>
        <div className="inner-most-add">
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              label="Name"
              name="name"
              className="ev-name"
              rules={[{ required: true }]}
            >
              <Input id="ev-name" className="custom-input" />
            </Form.Item>

            <Form.Item
              label="Date"
              name="date"
              className="ev-date"
              rules={[{ required: true }]}
            >
              <DatePicker
                id=""
                className="custom-input"
                style={{ width: '89%', height: '33px' }}
                format="DD-MM-YYYY"
                placeholder="dd-mm-yy"
              />
            </Form.Item>

            <Form.Item
              label="TIME"
              name="time"
              className="ev-date"
              rules={[{ required: true }]}
            >
              <TimePicker
                format='h:mm A'
                id=""
                className="custom-input"
                style={{ width: '89%', height: '33px' }}
                placeholder=""
              />
            </Form.Item>

            <Form.Item
              label="Location"
              name="location"
              className="ev-location"
              rules={[{ required: true }]}
            >
              <Input id="ev-location" className="custom-input" />
            </Form.Item>

            <Form.Item
              label="Description"
              name="description"
              className="ev-desc"
              rules={[{ required: true }]}
            >
              <TextArea id="ev-desci" rows={3} className="custom-input" />
            </Form.Item>

            <Form.Item>
              <Button id="add-event-btn" htmlType="submit">
                Add-Event
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default AddEvent;
