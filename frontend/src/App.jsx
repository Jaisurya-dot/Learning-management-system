import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Drawer from './components/drawer';
import Course from './components/course';
import CourseDetail from './components/CourseDetail';

function App() {
  return (
    <div className="flex">
      {/* Sidebar */}
      <Drawer />

      {/* Main Content Area */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={
            <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
              <div className="text-center">
                <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to LMS Pro</h1>
                <p className="text-xl text-gray-600">Select a menu item to get started</p>
              </div>
            </div>
          } />
          <Route path="/courses" element={<Course />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/grades" element={
            <div className="flex items-center justify-center h-screen">
              <h1 className="text-3xl font-bold text-gray-600">Grades - Coming Soon</h1>
            </div>
          } />
          <Route path="/settings" element={
            <div className="flex items-center justify-center h-screen">
              <h1 className="text-3xl font-bold text-gray-600">Settings - Coming Soon</h1>
            </div>
          } />
        </Routes>
      </div>
    </div>
  );
}

export default App;
