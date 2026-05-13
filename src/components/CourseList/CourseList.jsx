import React from 'react';
import CourseCard from '../CourseCard/CourseCard';
import { Sun, AlignLeft, Rotate3D } from 'lucide-react'; // Approximating icons from image

const CourseList = () => {
  const courses = [
    {
      id: 1,
      title: 'UX/UI: Web Interfaces',
      dateRange: '15 November - 17 January',
      price: 1600,
      rating: 5.0,
      description: 'An online course for those who want to delve into UX/UI design',
      tags: ['UX/UI Design', 'Web Design'],
      themeColor: 'var(--theme-purple)',
      icon: <Sun size={24} />
    },
    {
      id: 2,
      title: 'Creative Director',
      dateRange: '23 November - 18 January',
      price: 2800,
      rating: 4.9,
      description: 'You will understand how to work with the team, clients, productions, festivals',
      tags: ['Innovative Solutions'],
      themeColor: 'var(--theme-blue)',
      icon: <AlignLeft size={24} />
    },
    {
      id: 3,
      title: 'Motion Design, Basic',
      dateRange: '2 November - 10 January',
      price: 2000,
      rating: 4.8,
      description: 'An online course for those who want to switch to motion design',
      tags: ['Adobe After Effects'],
      themeColor: 'var(--theme-orange)',
      icon: <Rotate3D size={24} />
    }
  ];

  return (
    <div className="course-list">
      {courses.map((course) => (
        <CourseCard key={course.id} {...course} />
      ))}
    </div>
  );
};

export default CourseList;
