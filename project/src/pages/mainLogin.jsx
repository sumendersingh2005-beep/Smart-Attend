import React from 'react';
import Login1 from '../components/login1';
import Login2 from '../components/login2';
import './mainLogin.css';

const MainLogin = () => {
  return (
    <div className='main-login'>
      
      <Login1 />
      <Login2/>
    </div>
  );
};

export default MainLogin;
