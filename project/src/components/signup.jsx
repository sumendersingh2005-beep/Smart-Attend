import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button } from 'antd';
import { IoCloseCircleOutline } from "react-icons/io5";
import './signup.css';
import axios from 'axios';
import logo from '../assets/logo.jpg';
import { Slide, toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const signup = () => {
  const [form] = Form.useForm();
  const [isClosing, setIsClosing] = useState(false);
  const [data, setData] = useState("");
  const navigate = useNavigate();

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      navigate('/');
    }, 400);
  };
  //   const handleSubmit = async (values) => {
  //   try {
  //     const response = await axios.post("http://localhost:5000/api/auth/register", values);
  //     console.log(response.data);
  //     form.resetFields();
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  const handleSubmit = async (values) => {
    try {
      // fullName: values.fullName, 
      // email: values.userName,
      // rollNumber: values.rollNumber,
      // phoneNumber: values.phoneNumber,
      // password: values.password,
      // confirmPassword: values.confirmPassword

      const response = await axios.post("http://localhost:5000/api/auth/register", values)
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
            transition:Slide,
          });

        });
      form.resetFields();
      // console.log(payload); // Check payload structure
      // } catch (error) {
      //   setData(error.response.data.message)
      //   console.error("Error: ", error.response.data.message);
      // }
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
        transition:Slide,
      });

    }
  };

  return (
    <div className="signup-outer">
      <Form form={form} onFinish={handleSubmit}>
        <div id='signup-card' className={isClosing ? 'slide-up' : ''} >
          <div id='inner-most'>
            <div>
              <img src={logo} alt="logo" className='imge' />
            </div>

            <label htmlFor="fullName" id='fname'>Full Name</label>
            <Form.Item
              name="fullName"
              rules={[{ required: true, message: 'Please enter your full name' }]}
            >
              <Input id="fnm" />
            </Form.Item>

            <label htmlFor="email" id='fname'>Username</label>
            <Form.Item
              name="email"
              rules={[{ required: true, message: 'Please enter a username' }]}
            >
              <Input id="fnm" />
            </Form.Item> 


            <label htmlFor="course" id='course'>Course</label>
            <Form.Item
              name="course"
              rules={[{ required: true, message: 'Please enter a Course' }]}
            >
              <Input id="crs" />
            </Form.Item>


            <label htmlFor="branch" id='branch'>Branch</label>
            <Form.Item
              name="branch"
              rules={[{ required: true, message: 'Please enter a Branch' }]}
            >
              <Input id="fnm" />
            </Form.Item> 

            <label htmlFor="semester" id='semester'>Semester</label>
            <Form.Item
              name="semester"
              rules={[{ required: true, message: 'Please enter a Semester' }]}
            >
              <Input id="fnm" />
            </Form.Item>

            <label htmlFor="rollNumber" id='rlno'>Roll Number</label>
            <Form.Item
              name="rollNumber"
              rules={[{ required: true, message: 'Please enter your roll number' }]}
            >
              <Input id="rolno" />
            </Form.Item>

            <label htmlFor="phoneNumber" id='phn'>Phone Number</label>
            <Form.Item
              name="phoneNumber"
              rules={[{ required: true, message: 'Please enter your phone number' }]}
            >
              <Input id="phnnum" />
            </Form.Item>

            <label htmlFor="password" id='pswd'>Password</label>
            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please enter a password' }]}
            >
              <Input.Password style={
                {
                  borderRadius: "8px", height: "35px", width: "210px", background: "#f6f6f6", border: "2px solid #e9e9e9"
                }
              } />
            </Form.Item>

            <label htmlFor="confirmPassword" id='cpswd'>Confirm Password</label>
            <Form.Item
              name="confirmPassword"
              rules={[
                { required: true, message: 'Please confirm your password' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Passwords do not match'));
                  },
                }),
              ]}
            >
              <Input.Password style={
                {
                  borderRadius: "8px", height: "35px", width: "210px", background: "#f6f6f6", border: "2px solid #e9e9e9"
                }
              } />
            </Form.Item>

            <Form.Item style={{ width: '70%' }} >
              <Button id="sbutn" htmlType="submit">
                Signup
              </Button>
            </Form.Item>
          </div>
        </div>
      </Form> 
    </div>
  );
};

export default signup;
