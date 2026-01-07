 import React from 'react';
import './about.css';
import { Link } from 'react-router-dom';
import { FaInstagram, FaGithub } from "react-icons/fa";
import { PiFacebookLogoLight } from "react-icons/pi";
import { PiTwitterLogo } from "react-icons/pi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";

/* -----------------------------
   Footer Navigation Links
----------------------------- */
const quick_links = [
  { path: '/home', display: 'Home' },
  { path: '/about', display: 'About' },
  { path: '/events', display: 'Events' }
];

const quick_links2 = [
  { path: '/calender', display: 'Calender' },
  { path: '/mark-attendance', display: 'Mark-Attendance' },
  { path: '/update-attendance', display: 'Update-Attendance' }
];

const About = () => {
  /* -----------------------------
     Scroll Handler for Links
  ----------------------------- */
  const handleScroll = (e, path) => {
    e.preventDefault(); // Prevent actual page routing

    switch (path) {
      /* Discover Links */
      case '/home':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case '/about':
        document.querySelector('.footer')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case '/events':
        document.querySelector('#t-events-card')?.scrollIntoView({ behavior: 'smooth' });
        break;

      /* Quick Links 2 */
      case '/calender':
        document.querySelector('.calender')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case '/mark-attendance':
        document.querySelector('.mark')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case '/update-attendance':
        document.querySelector('.update')?.scrollIntoView({ behavior: 'smooth' });
        break;

      default:
        break;
    }
  };

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="row">

            {/* ---------------- Logo & Description ---------------- */}
            <div className="col">
              <div className="logo">
                <p className='p'>
                  Smart Attend is a web-based attendance system that uses OTP verification 
                  for secure and real-time attendance marking. Teachers generate a 15-second 
                  valid OTP, which students enter to mark their attendance. Upon successful 
                  entry, students receive an instant WhatsApp confirmation using Twilio API.
                </p>

                {/* Social Media Links */}
                <div className="social_links">
                  <span><Link to="https://www.instagram.com/?hl=en"><FaInstagram /></Link></span>
                  <span><Link to="https://en.wikipedia.org/wiki/GitHub"><FaGithub /></Link></span>
                  <span><Link to="https://www.facebook.com/"><PiFacebookLogoLight /></Link></span>
                  <span><Link to="https://x.com/"><PiTwitterLogo /></Link></span>
                </div>
              </div>
            </div>

            {/* ---------------- Discover Links ---------------- */}
            <div className="col">
              <h5 className="footer_link-title">Discover</h5>
              <ul className="footer_quick-links">
                {quick_links.map((item, index) => (
                  <li key={index}>
                    <Link to={item.path} onClick={(e) => handleScroll(e, item.path)}>
                      {item.display}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ---------------- Quick Links ---------------- */}
            <div className="col">
              <h5 className="footer_link-title">Quick Links</h5>
              <ul className="footer_quick-links">
                {quick_links2.map((item, index) => (
                  <li key={index}>
                    <Link to={item.path} onClick={(e) => handleScroll(e, item.path)}>
                      {item.display}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ---------------- Contact Section ---------------- */}
            <div className="col">
              <h5 className="footer_link-title">Contact</h5>
              <ul className="footer_quick-links">
                <li>
                  <h6><HiOutlineLocationMarker /> Address:</h6>
                  <p>Hamirpur, India</p>
                </li>
                <li>
                  <h6><MdOutlineMailOutline /> Email:</h6>
                  <p>SmartAttend@gmail.com</p>
                </li>
                <li>
                  <h6><FaPhone /> Phone:</h6>
                  <p>+91 1234568079</p>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
};

export default About;
