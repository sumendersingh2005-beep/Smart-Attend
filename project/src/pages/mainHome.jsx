import React, { useState } from 'react';
import logo from '../assets/main.png';
import Login1 from '../components/login1';
import Login2 from '../components/login2';
import Signup from '../components/signup';
import { IoCloseCircleOutline } from "react-icons/io5";
import './mainHome.css';

const MainHome = () => {
  const [activeLogin, setActiveLogin] = useState(null); // 'teacher' | 'student' | 'signup'

  const closeOverlay = () => setActiveLogin(null);

  return (
    <div className="main-container">
      <div className="main-card">
        <div className="left-right">
          {/* Left Section */}
        <div className="main-left">
          <h1 className="main-title">Smart Attend</h1>
          <p className="main-subtitle">
            Efficient and Real-time <br /> Attendance Management System
          </p>

          <div className="main-buttons">
            <button className="btn-teacher" onClick={() => setActiveLogin('teacher')}>
              Login as Teacher
            </button>
            <button className="btn-student" onClick={() => setActiveLogin('student')}>
              Login as Student
            </button>
          </div >

          <div className="s-div">
            <p className="signup-line">No account? No problem — tap Sign Up!</p>
            <button className="btn-signup" onClick={() => setActiveLogin('signup')}>
              Sign Up!
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="main-right">
          <img src={logo} alt="QR Illustration" className="main-image" />
        </div>
        </div>
      

      {/* Bottom Features Section */}
      <div className="features-section">
        <div className="feature-item">
          <span className="feature-icon">✔️</span>
          <p>Mark attendance<br />online</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">📊</span>
          <p>View reports &<br />analytics</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">🔒</span>
          <p>Secure login</p>
        </div>
        </div>
      </div>

      {/* Overlay Panel */}
      {activeLogin && (
        <div className="login-overlay">
          <div className={`login-panel ${activeLogin === 'signup' ? 'signup-slide' : 'login-slide'}`}> 
            <div className="close-btn" onClick={closeOverlay}>
              <IoCloseCircleOutline />
            </div>

            {activeLogin === 'teacher' && <Login1 />}
            {activeLogin === 'student' && <Login2 />}
            {activeLogin === 'signup' && <Signup />}
          </div>
        </div>
      )}
    </div>
  );
};

export default MainHome;
