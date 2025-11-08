import React, { useEffect, useState } from 'react'
import About from './pages/About'
import AddStudent from './pages/AddStudent'
import Dashboard from './pages/Dashboard'
import Header from './components/Header'
import initialStudents from './model/students.js'   // ✅ assuming default export
import { BrowserRouter as Router, Link, useNavigate, Routes, Route } from 'react-router-dom'

export default function AppWrapper() {
  return <App />
}

function App() {
  const [username, setUsername] = useState('')
  const [loggedIn, setLoggedIn] = useState(false);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem('Students') || 'null');

    if (savedStudents && savedStudents.length > 0) {
      const merged = [...initialStudents];
      savedStudents.forEach(s => {
        if (!merged.find(m => m.id === s.id)) merged.push(s)
      });
      setStudents(merged)
    }
    else {
      setStudents(initialStudents);
      localStorage.setItem("Students", JSON.stringify(initialStudents));
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("Students", JSON.stringify(students));
  }, [students])

  useEffect(() => {
    localStorage.setItem('Username', username);
    localStorage.setItem('LoggedIN', JSON.stringify(loggedIn));
  }, [username, loggedIn])

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() !== '') setLoggedIn(true);
  }

  const handleLogout = () => {
    setLoggedIn(false);
    setUsername('');
    localStorage.removeItem("LoggedIN")
    localStorage.removeItem("Username")
  }

  const handleAddSubmit = (student) => {
    setStudents(pre => [...pre, student]);
  }

  const handleUpdateSubmit = (student) => {
    setStudents(pre => pre.map(s => (s.id === student.id ? student : s)))
  }

  const handleDeleteSubmit = (id) => {
    if (!window.confirm('Delete this Attendance record'))
      return;
    setStudents(pre => pre.filter(s => s.id !== id));
  }

  const MainAppArea = ({ student, onAdd, onUpdate, onDelete }) => {
    const navigate = useNavigate();

    const handleEdit = (student) => {
      navigate('/add', { state: { student } });
    }

    return (
      <div>
        <nav className='nav'>
          <Link to='/'>Dashboard</Link> | <Link to='/add'>Add Student</Link> | <Link to="/about">About</Link>
        </nav>

        <Routes>
          <Route path='/' element={<Dashboard student={student} onDelete={onDelete} onEdit={handleEdit} />} />
          <Route path='/add' element={<AddStudent onAdd={onAdd} onUpdate={onUpdate} />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </div>
    )
  }

  return (
    <Router>
      <Header loggedIn={loggedIn} onLogout={handleLogout} />
      {!loggedIn ? (
        <form className='login-form' onSubmit={handleLogin}>
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder='Enter Username'
          />
          <button type='submit'>Login</button>
        </form>
      ) : (
        <MainAppArea
          student={students}
          onAdd={handleAddSubmit}
          onUpdate={handleUpdateSubmit}
          onDelete={handleDeleteSubmit}
        />
      )}
    </Router>
  )
}
