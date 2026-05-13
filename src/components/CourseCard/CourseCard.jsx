import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import './CourseCard.css';

const CourseCard = ({ title, dateRange, price, rating, description, tags, themeColor, icon }) => {
  return (
    <div className="course-card">
      <div className="course-card-left" style={{ backgroundColor: themeColor }}>
        <div className="course-icon">{icon}</div>
        <div className="course-dates">
          <span className="start-label">Start:</span>
          <span className="date-range">{dateRange}</span>
        </div>
        <div className="course-price-box">
          <span className="price-label">Price</span>
          <span className="price-value">${price}</span>
        </div>
      </div>
      
      <div className="course-card-right">
        <div className="course-header">
          <h3 className="course-title">{title}</h3>
          <div className="course-rating">
            <Star size={16} fill="currentColor" />
            <span>{rating}</span>
          </div>
        </div>
        
        <p className="course-description">{description}</p>
        
        <div className="course-footer">
          <div className="course-tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
          <button className="action-btn">
            <ArrowRight size={20} color="white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
