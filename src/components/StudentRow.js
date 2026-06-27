import React, { useState } from 'react';
import './StudentRow.css';

function StudentRow({ student, index, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleDeleteClick = () => {
    if (confirmDelete) {
      onDelete(student.rollNumber);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  const gradeClass = `grade-badge grade-${student.grade.replace('+', 'plus')}`;
  const isPassing = student.marks >= 50;

  return (
    <tr className="student-row">
      <td className="td-index">{index}</td>
      <td className="td-roll">
        <span className="roll-chip">{student.rollNumber}</span>
      </td>
      <td className="td-name">{student.name}</td>
      <td className="td-marks">
        <div className="marks-bar-wrap">
          <span className="marks-value">{student.marks}</span>
          <div className="marks-bar">
            <div
              className="marks-fill"
              style={{ width: `${student.marks}%`, background: getBarColor(student.marks) }}
            />
          </div>
        </div>
      </td>
      <td className="td-grade">
        <span className={gradeClass}>{student.grade}</span>
      </td>
      <td className="td-status">
        {isPassing ? (
          <span className="status-pass">Pass</span>
        ) : (
          <span className="status-fail">Fail</span>
        )}
      </td>
      <td className="td-action">
        <button
          className={`delete-btn ${confirmDelete ? 'delete-confirm' : ''}`}
          onClick={handleDeleteClick}
        >
          {confirmDelete ? 'Confirm?' : 'Delete'}
        </button>
      </td>
    </tr>
  );
}

function getBarColor(marks) {
  if (marks >= 80) return '#4ade80';
  if (marks >= 60) return '#facc15';
  if (marks >= 50) return '#fb923c';
  return '#f87171';
}

export default StudentRow;