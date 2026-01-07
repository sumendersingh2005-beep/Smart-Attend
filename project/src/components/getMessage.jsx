import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { Form, Input, Button } from 'antd';
import './EventOperations/deleteEvent';
import { toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Record from './recordMessage';

const getMessage = () => {
    const [form] = Form.useForm();
    const [showOverlay, setShowOverlay] = useState(false);
    const [records, setRecords] = useState([]);

    const handleSubmit = async (values) => {
        try {
            const response = await axios.get("http://localhost:5000/api/attendence/getList", {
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
        <div className="outer">
            <Form form={form}
            onFinish={handleSubmit}>
                <div className='head-div'>
                    <div>
                        <h2 className='card-head'>Attendance Message</h2>
                    </div>
                </div>
                <Form.Item
                    name="subject"
                    rules={[{ required: true, message: 'Please enter Subject' }]}
                >
                    <Input className="del-ev" placeholder="Subject Name" />
                </Form.Item>

                <Form.Item>
                    <Button   id="del-ev-btn"
                    htmlType='submit'>
                        Get-List
                    </Button>
                </Form.Item>
            </Form>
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

export default getMessage;
