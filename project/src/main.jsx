import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import { ToastContainer } from 'react-toastify';  
import './index.css'
// import App from './App.jsx'
import Navbar from './components/navbar.jsx'
import Signup from './components/signup.jsx'
import GetAtt from './components/getAtt.jsx'
import MarkAtt from './components/markAtt.jsx' 
import UpdateAtt from './components/updateAtt.jsx' 
import Events from './components/events.jsx' 
import StudentDash from './pages/studentDash.jsx'
import About from './pages/about.jsx'
import TeacherDash from './pages/teacherDash.jsx'
import Home from './pages/mainHome.jsx'
import Login1 from './components/login1.jsx'
import Login2 from './components/login2.jsx'
import Record from './components/Record.jsx';
import SignupT from './components/signupT.jsx';


createRoot(document.getElementById('root')).render(
  //  <BrowserRouter>
  //   <Routes>
  //     <Route path="/" element={<Navbar />}/>
  //       <Route index element={<App />} /> 
  //       <Route path='/navbar' element={<Navbar/>} />
  //   </Routes>*
  // </BrowserRouter>
  <BrowserRouter>
    <> 
    <ToastContainer />
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/login1" element={<Login1/>}/>
      <Route path="/login2" element={<Login2/>}/>
      {/* <Route path="/" element={<App/>}/> */}
      <Route path="/navbar" element={<Navbar />}/>
      <Route path='/signup' element={<Signup />} /> 
      <Route path='/signupT' element={<SignupT />} />
      <Route path='/sDash' element={<StudentDash />} /> 
      <Route path='/getAtt' element={<GetAtt />} /> 
      <Route path='/markAtt' element={<MarkAtt />} />  
      <Route path='/updateAtt' element={<UpdateAtt />} />  
      <Route path='/events' element={<Events />} />  
      <Route path='/about' element={<About />} />  
      <Route path='/tDash' element={<TeacherDash />} />  
      <Route path='/record' element={<Record />} />  
    </Routes></>
  </BrowserRouter>
)
