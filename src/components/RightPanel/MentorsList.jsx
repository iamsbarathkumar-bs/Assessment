import React from 'react';
import MentorCard from './MentorCard';
import './MentorsList.css';

const MentorsList = () => {
  const mentors = [
    {
      id: 1,
      name: 'James King',
      role: 'UX / UI Designer',
      experience: 'Exp. 6 years',
      avatar: 'https://i.pravatar.cc/150?img=11'
    },
    {
      id: 2,
      name: 'Evie Harris',
      role: 'Graphic Designer',
      experience: 'Exp. 5 years',
      avatar: 'https://i.pravatar.cc/150?img=5'
    },
    {
      id: 3,
      name: 'Gilbert Smith',
      role: 'Creative director',
      experience: 'Exp. 7 years',
      avatar: 'https://i.pravatar.cc/150?img=12'
    }
  ];

  return (
    <div className="mentors-widget">
      <h3 className="widget-title">Mentors:</h3>
      <div className="mentors-list">
        {mentors.map(mentor => (
          <MentorCard key={mentor.id} {...mentor} />
        ))}
      </div>
    </div>
  );
};

export default MentorsList;
