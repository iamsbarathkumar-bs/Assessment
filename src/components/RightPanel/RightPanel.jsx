import React from 'react';
import CalendarWidget from './CalendarWidget';
import MentorsList from './MentorsList';
import ProgressWidget from './ProgressWidget';
import './RightPanel.css';

const RightPanel = () => {
  return (
    <aside className="right-panel">
      <CalendarWidget />
      <MentorsList />
      <ProgressWidget />
    </aside>
  );
};

export default RightPanel;
