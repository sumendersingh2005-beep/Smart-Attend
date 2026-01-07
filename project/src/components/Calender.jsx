import React, { useState, useEffect } from 'react';
import './Calender.css';
// background: linear-gradient(135deg, #fbab23 0%, #f9d28f 100%);
const Calendar = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 51 }, (_, i) => 2000 + i);

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const isToday = (day) => {
    return (
      day === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    );
  };

  const handlePrevMonth = () => {
    setCurrentMonth(prev => {
      if (prev === 0) {
        setCurrentYear(year => year - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => {
      if (prev === 11) {
        setCurrentYear(year => year + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const handleTodayClick = () => {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const blanks = Array.from({ length: firstDay }, (_, i) => <div key={`b-${i}`} className="calendar-day" />);
    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      return (
        <div key={day} className={`calendar-day ${isToday(day) ? 'today' : ''}`}>
          {day}
        </div>
      );
    });

    return [...blanks, ...days];
  };

  return (
    <div className="calendar-container">
      <div className='calendar-div'>
          <div>
            <h2 className='card-head'>Calendar</h2>
          </div>
        </div>
      <div className="calendar-header">
        <div className="nav-buttons">
          <button onClick={handlePrevMonth}>&lt;</button>
          <select value={currentMonth} onChange={e => setCurrentMonth(parseInt(e.target.value))}>
            {months.map((month, idx) => (
              <option key={idx} value={idx}>{month}</option>
            ))}
          </select>
          <select value={currentYear} onChange={e => setCurrentYear(parseInt(e.target.value))}>
            {years.map((year, idx) => (
              <option key={idx} value={year}>{year}</option>
            ))}
          </select>
          <button onClick={handleNextMonth}>&gt;</button>
        </div>
      </div>

      <div className="calendar-grid">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="calendar-day-header">{day}</div>
        ))}
        {renderCalendar()}
      </div>

      <button className="today-button" onClick={handleTodayClick}>Today</button>
    </div>
  );
};

export default Calendar;
