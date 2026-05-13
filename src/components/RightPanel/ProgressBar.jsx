import React from 'react';

const ProgressBar = ({ title, percentage }) => {
  return (
    <div className="progress-item">
      <div className="progress-info">
        <span className="progress-title">{title}</span>
        <span className="progress-percentage">{percentage}%</span>
      </div>
      <div className="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
