import React from 'react'

function StudentCard({ student, onDelete, onEdit }) {

  const formatDisplayDate = (isoDate) => {
    if (!isoDate) return '-';
    const [y, m, d] = isoDate.split('-');
    return `${d}/${m}/${y}`;
  }

  return (
    <div className='card'>
      <h3>{student.name}</h3>
      <p><strong>Status:</strong> {student.status}</p>
      <p><strong>Date:</strong> {formatDisplayDate(student.date)}</p>
      <p><strong>Day:</strong> {student.day}</p>
      <div style={{ marginTop: 10 }}>
        <button onClick={() => onEdit(student)} style={{ marginRight: 8 }}>Edit</button>
        <button onClick={() => onDelete(student.id)} style={{ marginRight: 8 }}>Delete</button>
      </div>
    </div>
  )
}

export default StudentCard;
