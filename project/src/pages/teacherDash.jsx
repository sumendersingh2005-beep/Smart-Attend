import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import "./teacherDash.css";
import { Form, Input, Button } from 'antd';
import { Link } from 'react-router-dom';
import Events from '../components/events';
import Navbar from '../components/navbart';
import GetAtt from '../components/getAtt';
import GetToday from '../components/getToday';
import MarkAtt from '../components/markAtt';
import UpdateAtt from '../components/updateAtt';
import Calendar from '../components/Calender';
import AddEvent from '../components/EventOperations/addEvent';
import UpdateEvent from '../components/EventOperations/updateEvent';
import DeleteEvent from '../components/EventOperations/deleteEvent';
import Message from '../components/getMessage';
import About from './about';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const TeacherDash = () => {
  const [form] = Form.useForm();
  const getAttRef = useRef(null);
  const eventsRef = useRef(null);
  const markAttRef = useRef(null);
  const aboutRef = useRef(null);
  const updateRef = useRef(null);
  const calendarRef = useRef(null);
  const addEventRef = useRef(null);
  const updateEventRef = useRef(null);
  const deleteEventRef = useRef(null);
  const messageRef = useRef(null);
  const [otp, setOtp] = useState('');
  const [timeoutId, setTimeoutId] = useState(null);
  const [reloadTrigger, setReloadTrigger] = useState(0);

  // ✅ Get token from localStorage
  const token = localStorage.getItem("token");

  // ✅ Axios instance with JWT header
  const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // ✅ Show login success toast on mount
  useEffect(() => {
    const loginMessage = localStorage.getItem("loginMessage");
    if (loginMessage) {
      toast.success(loginMessage, {
        position: "top-center",
        autoClose: 4000,
        icon: "✅",
        hideProgressBar: true,
        transition: Slide,
      });
      localStorage.removeItem("loginMessage");
    }
  }, []);

  const scrollToSection = (ref) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleGetAttClick = () => scrollToSection(getAttRef);
  const handleMarkAttClick = () => scrollToSection(markAttRef);
  const handleAboutClick = () => scrollToSection(aboutRef);

  // 🔹 Generate OTP and start attendance session
  const handleGenerateOtp = async () => {
    try {
      const values = await form.validateFields();
      const response = await api.post("/otp/generate", { subject: values.subject });
      const { otp, message } = response.data;

      setOtp(otp);
      form.setFieldsValue({ otp });

      toast.success(message, {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: true,
        icon: "✅",
        transition: Slide,
      });

      if (timeoutId) clearTimeout(timeoutId);
      const id = setTimeout(() => {
        setOtp('');
        form.setFieldsValue({ otp: '' });
      }, 15000);
      setTimeoutId(id);
    } catch (error) {
      const errMsg = error?.response?.data?.message || "Something went wrong";
      toast.error(errMsg, {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: true,
        icon: "❌",
        transition: Slide,
      });
    }
  };

  return (
    <>
      <ToastContainer />
      <Navbar onGetAttClick={handleGetAttClick} onMarkAttClick={handleMarkAttClick} onAboutClick={handleAboutClick} />

      {/* OTP Section */}
      <Form layout="inline" className='otp-session-div' form={form}>
        <Form.Item name="subject" rules={[{ required: true, message: "Subject required" }]}>
          <Input placeholder="Subject" />
        </Form.Item>

        <Form.Item>
          <Button htmlType='submit' onClick={handleGenerateOtp} id='otp-gen-btn'>
            Generate OTP
          </Button>
        </Form.Item>

        <Form.Item>
          <Input
            name='otp'
            className='out-otp'
            placeholder="OTP"
            readOnly
            value={otp}
            style={{ width: 150 }}
          />
        </Form.Item>
      </Form>

      {/* Sidebar & Main Sections */}
      <div className='t-outermost'>
        <div className='t-leftdiv'>
          <div className='t-leftcondiv'>
            <div id='t-events-card'>
              <ul>
                <li className='list'><Link to="#" className='listcont' onClick={() => scrollToSection(eventsRef)}>Events</Link></li>
                <li className='list'><Link to="#" className='listcont' onClick={() => scrollToSection(updateRef)}>Update-Attendance</Link></li>
                <li className='list'><Link to="#" className='listcont' onClick={() => scrollToSection(calendarRef)}>Calendar</Link></li> 
                <li className='list'><Link to="#" className='listcont' onClick={() => scrollToSection(messageRef)}>Message</Link></li>
                <li className='list'><button className='events-btn' onClick={() => scrollToSection(addEventRef)}>Add-Event</button></li>
                <li className='list'><button className='events-btn' onClick={() => scrollToSection(updateEventRef)}>Update-Event</button></li>
                <li className='list'><button className='events-btn' onClick={() => scrollToSection(deleteEventRef)}>Delete-Event</button></li>
              </ul>
            </div>
          </div>
        </div>

        <div className='t-rightdiv'>
          <div className='events-div' ref={eventsRef}>
            <Events triggerReload={reloadTrigger} api={api} /> {/* Pass api to Events */}
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className="t-cards">
        <div className="update" ref={updateRef}><UpdateAtt api={api} /></div>
        <div ref={calendarRef} className='calender'>
          <Calendar api={api} />
          <div className="delete-event" ref={deleteEventRef}><DeleteEvent api={api} /></div>
        </div>
        <div className="mark" ref={markAttRef}><MarkAtt api={api} /></div>
      </div>

      {/* Event Operations */}
      <div className="t-event">
        <div ref={addEventRef}><AddEvent api={api} /></div>
        <div className="get" ref={getAttRef}><GetToday api={api} />
        <div className="delete-event" ref={messageRef}><Message api={api} /></div>
        </div>
        <div ref={updateEventRef}><UpdateEvent api={api} /></div>
      </div>

      {/* About Section */}
      <div ref={aboutRef}><About /></div>
    </>
  );
};

export default TeacherDash;
