import React from 'react';
import './Header.css';

function Header({ totalStudents }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <div className="logo-badge">SMS</div>
          <div>
            <h1 className="header-title">Student Management System</h1>
            <p className="header-subtitle">Track, manage and monitor student records</p>
          </div>
        </div>
        <div className="header-stat">
          <span className="stat-number">{totalStudents}</span>
          <span className="stat-label">Total Students</span>
        </div>
      </div>
    </header>
  );
}

export default Header;