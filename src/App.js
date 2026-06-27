import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';
import Header from './components/Header';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  const deleteStudent = (rollNumber) => {
    const updated = students.filter((s) => s.rollNumber !== rollNumber);
    setStudents(updated);
  };

  return (
    <div className="app-container">
      <Header totalStudents={students.length} />
      <main className="main-content">
        <StudentForm onAddStudent={addStudent} existingRolls={students.map(s => s.rollNumber)} />
        <StudentTable students={students} onDeleteStudent={deleteStudent} />
      </main>
    </div>
  );
}

export default App;