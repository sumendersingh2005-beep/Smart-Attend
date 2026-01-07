import React, { useRef, useState, useEffect } from 'react';
import './studentDash.css';
import logo from '../assets/profile.jpeg';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
import GetAtt from '../components/getAtt';
import MarkAtt from '../components/markAtt';
import About from '../pages/s-about';
import Calendar from '../components/Calender';
import Events from '../components/events';
import AddEvent from '../components/EventOperations/addEvent';
import { ToastContainer, toast, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const StudentDash = () => {
  const getAttRef = useRef(null);
  const eventsRef = useRef(null);
  const markAttRef = useRef(null);
  const aboutRef = useRef(null);
  const calendarRef = useRef(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [branch, setBranch] = useState('');
  const [semester, setSemester] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [reloadTrigger, setReloadTrigger] = useState(0);

  const handleEventAdded = () => {
    setReloadTrigger(prev => prev + 1); // Triggers event re-fetch
  };

  // ✅ Toast show logic on mount
  useEffect(() => {
    const loginMessage = localStorage.getItem("loginMessage");
    if (loginMessage) {
      toast.success(loginMessage, {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: true,
        icon: "✅",
        transition: Slide,
      });
      localStorage.removeItem("loginMessage"); // prevent repeat on refresh
    }
    const fetchFullName = async () => {
      const email = localStorage.getItem("userEmail");
      if (!email) return;

      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:5000/api/auth/getUser?email=${email}`, {
          headers: {
            Authorization: `Bearer ${token}`   
          }
        });
        const data = await res.json();
        if (res.ok) {
          if (data.fullName) setFullName(data.fullName);
          if (data.email) setEmail(data.email);
          if (data.course) setCourse(data.course);
          if (data.branch) setBranch(data.branch);
          if (data.semester) setSemester(data.semester);
          if (data.rollNumber) setRollNumber(data.rollNumber);
          if (data.phoneNumber) setPhoneNumber(data.phoneNumber);
        }
      } catch (err) {
        console.error("Failed to fetch the data:", err);
      }
    };

    fetchFullName();
  }, []);

  const scrollToSection = (ref) => {
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleGetAttClick = () => scrollToSection(getAttRef);
  const handleMarkAttClick = () => scrollToSection(markAttRef);
  const handleAboutClick = () => scrollToSection(aboutRef);

  return (
    <>
      <Navbar onGetAttClick={handleGetAttClick} onMarkAttClick={handleMarkAttClick} onAboutClick={handleAboutClick} />
      <div className='outermost'>
        <div className='leftdiv'>
          <div className='leftcondiv'>
            <div id='card'>
              <ul>
                <li className='list'><Link to="#" className='listcont' onClick={() => scrollToSection(aboutRef)}>About</Link></li>
                <li className='list'><Link to="#" className='listcont' onClick={() => scrollToSection(eventsRef)}>Events</Link></li>
                <li className='list'><Link to="#" className='listcont' onClick={() => scrollToSection(calendarRef)}>Calendar</Link></li>
                <li className='list'><Link to="#" className='listcont'>VideoIntro</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className='rightdiv'>
          <div className='profile'>
            <div className='rightcondiv1'>
              <div><img src={logo} alt="logo" className='proimg' /></div>
              <div className='scont'>
                <h6 className='sname'>{fullName ? `${fullName}` : "Smart Attend"}</h6>
                <p className='uname'>{course ? `${course}` : "B.Tech"}({branch ? `${branch}` : "CSE"}) , University School of  Studies (USS) , <br />  SEMESTER  {semester ? `${semester}` : "8th"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='rightcondiv2'>
        <div className="overview"><p className="over">Overview</p></div>
        <div className="sinfo">
          <div className='leftsinfo'>
            <ul className='sinlist'>
              <li className='lists'><Link to="#" className='listscontl'>FullName</Link></li>
              <li className='lists'><Link to="#" className='listscontl'>UserName</Link></li>
              <li className='lists'><Link to="#" className='listscontl'>Course</Link></li>
              <li className='lists'><Link to="#" className='listscontl'>Branch</Link></li>
              <li className='lists'><Link to="#" className='listscontl'>Semester</Link></li>
              <li className='lists'><Link to="#" className='listscontl'>RollNumber</Link></li>
              <li className='lists'><Link to="#" className='listscontl'>PhoneNumber</Link></li>
            </ul>
          </div>
          <div className='rightsinfo'>
            <ul className='sinlist'>
              <li className='lists'><Link to="#" className='listscontr'>{fullName ? `${fullName}` : "Smart Attend"}</Link></li>
              <li className='lists'><Link to="#" className='listscontr'>{email ? `${email}` : "Email"}</Link></li>
              <li className='lists'><Link to="#" className='listscontr'>{course ? `${course}` : "Course"}</Link></li>
              <li className='lists'><Link to="#" className='listscontr'>{branch ? `${branch}` : "Branch"}</Link></li>
              <li className='lists'><Link to="#" className='listscontr'>{semester ? `${semester}` : "Branch"}</Link></li>
              <li className='lists'><Link to="#" className='listscontr'>{rollNumber ? `${rollNumber}` : "RollNumber"}</Link></li>
              <li className='lists'><Link to="#" className='listscontr'>{phoneNumber ? `${phoneNumber}` : "PhoneNumber"}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="Att">
        <div className="get" ref={getAttRef}><GetAtt /></div>
        <div className="mark" ref={markAttRef}><MarkAtt /></div>
        <div className="calendar" ref={calendarRef}><Calendar /></div>
      </div>
      <div className='Events-div' ref={eventsRef}>
        <Events triggerReload={reloadTrigger} />
      </div>


      <div ref={aboutRef} className='about'>
        <About />
      </div>
    </>
  );
};

export default StudentDash;
