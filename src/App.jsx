import React from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import Tabs from './components/Tabs/Tabs';
import CourseList from './components/CourseList/CourseList';
import RightPanel from './components/RightPanel/RightPanel';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      
      <main className="main-content">
        <Header />
        <Tabs />
        <CourseList />
      </main>
      
      <RightPanel />
    </div>
  );
}

export default App;
