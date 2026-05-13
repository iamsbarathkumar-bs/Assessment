import React from 'react';
import ProgressBar from './ProgressBar';
import './ProgressWidget.css';

const ProgressWidget = () => {
  const progressData = [
    { id: 1, title: 'Digital Marketing - Unit 3', percentage: 80 },
    { id: 2, title: 'Financial Analyst Course - Unit 1', percentage: 60 },
    { id: 3, title: 'Financial Analyst Course - Unit 2', percentage: 40 },
  ];

  return (
    <div className="progress-widget">
      <h3 className="widget-title">Learning Progress</h3>
      <div className="progress-list">
        {progressData.map(item => (
          <ProgressBar key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default ProgressWidget;
