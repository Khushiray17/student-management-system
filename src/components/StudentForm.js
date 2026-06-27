import React, { useState } from 'react';
import './StudentForm.css';

function StudentForm({ onAddStudent, existingRolls }) {
  const [rollNumber, setRollNumber] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!rollNumber.trim()) {
      newErrors.rollNumber = 'Roll Number is required.';
    } else if (rollNumber.trim().length < 3) {
      newErrors.rollNumber = 'Roll Number must be at least 3 characters.';
    } else if (existingRolls.includes(rollNumber.trim())) {
      newErrors.rollNumber = 'This Roll Number already exists.';
    }

    if (!name.trim()) {
      newErrors.name = 'Student Name is required.';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!marks.trim()) {
      newErrors.marks = 'Marks are required.';
    } else if (isNaN(marks) || Number(marks) < 0 || Number(marks) > 100) {
      newErrors.marks = 'Marks must be between 0 and 100.';
    }

    return newErrors;
  };

  const getGrade = (m) => {
    if (m >= 90) return 'A+';
    if (m >= 80) return 'A';
    if (m >= 70) return 'B';
    if (m >= 60) return 'C';
    if (m >= 50) return 'D';
    return 'F';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMsg('');
      return;
    }
    const newStudent = {
      rollNumber: rollNumber.trim(),
      name: name.trim(),
      marks: Number(marks),
      grade: getGrade(Number(marks)),
    };
    onAddStudent(newStudent);
    setRollNumber('');
    setName('');
    setMarks('');
    setErrors({});
    setSuccessMsg(`${newStudent.name} has been added successfully!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <section className="form-section">
      <div className="form-header">
        <h2 className="form-title">Add New Student</h2>
        <p className="form-desc">Fill in the details below to add a student record.</p>
      </div>

      <form onSubmit={handleSubmit} className="student-form" noValidate>

        {/* Roll Number */}
        <div className="form-group">
          <label htmlFor="rollNumber" className="form-label">Roll Number</label>
          <input
            id="rollNumber"
            type="text"
            className={`form-input ${errors.rollNumber ? 'input-error' : ''}`}
            placeholder="e.g. 25EM115B05"
            value={rollNumber}
            onChange={(e) => {
              setRollNumber(e.target.value);
              if (errors.rollNumber) setErrors({ ...errors, rollNumber: '' });
            }}
          />
          {errors.rollNumber && <span className="error-msg">{errors.rollNumber}</span>}
        </div>

        {/* Student Name */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">Student Name</label>
          <input
            id="name"
            type="text"
            className={`form-input ${errors.name ? 'input-error' : ''}`}
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: '' });
            }}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        {/* Marks */}
        <div className="form-group">
          <label htmlFor="marks" className="form-label">
            Marks <span className="marks-hint">(out of 100)</span>
          </label>
          <input
            id="marks"
            type="number"
            className={`form-input ${errors.marks ? 'input-error' : ''}`}
            placeholder="e.g. 85"
            value={marks}
            onChange={(e) => {
              setMarks(e.target.value);
              if (errors.marks) setErrors({ ...errors, marks: '' });
            }}
          />
          {errors.marks && <span className="error-msg">{errors.marks}</span>}
        </div>

        <button type="submit" className="submit-btn">+ Add Student</button>
      </form>

      {successMsg && <div className="success-msg">{successMsg}</div>}
    </section>
  );
}

export default StudentForm;