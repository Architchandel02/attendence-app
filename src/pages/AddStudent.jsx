import React from 'react'
import { useLocation } from 'react-router-dom';

import AddStudentForm from '../components/AddStudentForm';

function AddStudent({onAdd,onUpdate}) {
    const location=useLocation();
    const editStudent=(location.state?.student || null )

  return (
    <div>
      <h2>{editStudent?'Edit Student Attendance':'Add New Student'}</h2>
      <AddStudentForm onAdd={onAdd} onUpdate={onUpdate} editStudent={editStudent}/>
    </div>
  )
}

export default AddStudent;
