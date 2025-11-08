import React from 'react'
import StudentCard from '../components/StudentCard'

function Dashboard({ student, onDelete, onEdit }) {
  return (
    <div>
      <h2>Dashboard</h2>
      {student.length === 0 ? (
        <p>No Student Yet</p>
      ) : (
        <div className='cards'>
          {student.map(s => (
            <StudentCard key={s.id} student={s} onDelete={onDelete} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Dashboard;
