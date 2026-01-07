import React, { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { Link } from 'react-router-dom';
import './navbar.css';

const Navbar = ({ onGetAttClick, onMarkAttClick, onAboutClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [fullName,setFullName] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };


  useEffect(() => {
    const fetchFullName = async () => {
      const email = localStorage.getItem("userEmail");
      if (!email) return;

      try {
        const res = await fetch(`http://localhost:5000/api/auth/getUser?email=${email}`);
        const data = await res.json();
        if (res.ok) {
          setFullName(data.fullName);
        }
      } catch (err) {
        console.error("Failed to fetch full name:", err);
      }
    };

    fetchFullName();
  }, []);



  return (
    <>
      <div className="Navbar">
        <img src={logo} className="Nav-logo" alt="logo" />
        <ul className="ul smart-title">
          <li className="li1">
            <Link className="items" to="#">{fullName ? `${fullName}` : "Student Dash"}</Link>
          </li>
        </ul>

        {/* Hamburger Button */}
        <button className="nav-btn" onClick={toggleMenu}>
          ☰
        </button>

        {/* Web Menu (visible on desktop) */}
        <ul className="ul menu-web">
          <li className="li3"><button className="items" onClick={onGetAttClick}>Get-Attendance</button></li>
          <li className="li4"><button className="items" onClick={onMarkAttClick}>Mark-Attendance</button></li>
          <li className="li4"><button className="items" onClick={onAboutClick}>About Us</button></li>
          <li className="li4"><button className="butn" onClick={handleLogout}>Logout</button></li>
        </ul>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="menu-mobile">
          <ul className="dropdown-list">
            <li><button className="items" onClick={onGetAttClick}>Get-Attendance</button></li>
            <li><button className="items" onClick={onMarkAttClick}>Mark-Attendance</button></li>
            <li><button className="items" onClick={onAboutClick}>About Us</button></li>
            <li><button className="butn" onClick={handleLogout}>Logout</button></li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
