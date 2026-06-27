import React from 'react';
import StudentRow from './StudentRow';
import './StudentTable.css';

function StudentTable({ students, onDeleteStudent }) {
  if (students.length === 0) {
    return (
      <section className="table-section">
        <div className="table-header">
          <h2 className="table-title">Student Records</h2>
        </div>
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p className="empty-title">No students added yet</p>
          <p className="empty-subtitle">Use the form above to add your first student record.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="table-section">
      <div className="table-header">
        <h2 className="table-title">Student Records</h2>
        <span className="record-count">{students.length} record{students.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Roll No.</th>
              <th>Student Name</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <StudentRow
                key={student.rollNumber}
                student={student}
                index={index + 1}
                onDelete={onDeleteStudent}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentTable;