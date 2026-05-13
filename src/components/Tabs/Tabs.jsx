import React from 'react';
import './Tabs.css';

const Tabs = () => {
  const categories = ['Advertising', 'Design', 'Marketing', 'Illustration', 'Brand'];

  return (
    <div className="tabs-container">
      {categories.map((category, index) => (
        <button
          key={index}
          className={`tab-btn ${category === 'Design' ? 'active' : ''}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
