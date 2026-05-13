import React from 'react';

const MentorCard = ({ avatar, name, role, experience }) => {
  return (
    <div className="mentor-card">
      <div className="mentor-avatar">
        {/* Placeholder for avatar image */}
        <div className="avatar-placeholder" style={{ backgroundImage: `url(${avatar})` }}></div>
      </div>
      <div className="mentor-info">
        <h4 className="mentor-name">{name}</h4>
        <p className="mentor-role">{role}</p>
      </div>
      <div className="mentor-experience">
        {experience}
      </div>
    </div>
  );
};

export default MentorCard;
