import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './CalendarWidget.css';

const CalendarWidget = () => {
  const days = [
    { name: 'SUN', date: '2', active: false },
    { name: 'MON', date: '3', active: true },
    { name: 'TUE', date: '4', active: false },
    { name: 'WED', date: '5', active: false },
    { name: 'THU', date: '6', active: false },
    { name: 'FRI', date: '7', active: false },
    { name: 'SAT', date: '8', active: false },
  ];

  return (
    <div className="calendar-widget">
      <div className="calendar-header">
        <h3 className="month-year">November 2021</h3>
        <div className="calendar-nav">
          <button className="nav-btn"><ChevronLeft size={16} /></button>
          <button className="nav-btn"><ChevronRight size={16} /></button>
        </div>
      </div>
      
      <div className="calendar-days">
        {days.map((day, index) => (
          <div key={index} className={`day-item ${day.active ? 'active' : ''}`}>
            <span className="day-name">{day.name}</span>
            <span className="day-number">{day.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarWidget;
