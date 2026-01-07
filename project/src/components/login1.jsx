import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import './login.css';
import axios from 'axios';
import { Button, Form, Input } from 'antd';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login1() {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/loginT", values);

      if (res.data.success) {
        // Save JWT token & email
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("loginMessage", res.data.message);
        localStorage.setItem("userEmail", values.email);

        toast.success(res.data.message, {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: true,
          transition: Slide,
        });

        setTimeout(() => {
          navigate('/tDash'); // Navigate to teacher dashboard
        }, 1500);
      }

      form.resetFields();
    } catch (error) {
      const errMsg = error?.response?.data?.message || "Something went wrong";
      toast.error(errMsg, {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: true,
        icon: "❌",
        transition: Slide,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='back'>
      <ToastContainer />
      <Form
        form={form}
        onFinish={handleSubmit}
        className='card'
        layout="vertical"
      >
        <div className='inner-most-teacher'>
          <img src={logo} alt="logo" className='imge' />
          <h4 className='login-as'>Login As Teacher</h4>

          <label htmlFor="t-username" id='teacher-username'>Email</label>
          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Enter a valid email' }
            ]}
            style={{ width: '100%', marginBottom: '8px' }}
          >
            <Input id="t-username" />
          </Form.Item>

          <label htmlFor="t-password" id='teacher-password'>Password</label>
          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
            style={{ width: '100%', marginBottom: '8px' }}
          >
            <Input.Password
              style={{
                borderRadius: "8px",
                height: "35px",
                width: "210px",
                background: "#f6f6f6",
                border: "2px solid #e9e9e9"
              }}
            />
          </Form.Item>

          <Form.Item style={{ width: '100%', marginTop: '10px' }}>
            <Button
              id='t-btn'
              htmlType="submit"
              type="primary"
              loading={loading}
              style={{ width: '100%', height: '35px', borderRadius: '8px' }}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </Form.Item>
        </div>
      </Form>
    </div>
  );
}

export default Login1;
