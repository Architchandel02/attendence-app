import React, { useEffect, useState } from 'react'

function AddStudentForm({ onAdd, onUpdate, editStudent }) {
    const [name, setName] = useState("");
    const [status, setStatus] = useState("");
    useEffect(() => {
        if (editStudent) {
            setName(editStudent.name);
            setStatus(editStudent.status);
        }
        else {
            setName("");
            setStatus("");
        }
    }, [editStudent]);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() === '') return;

        const today = new Date();
        const date = today.toISOString().split('T')[0];
        const day = today.toLocaleDateString('en-us', { weekday: 'long' })
        const studentObj = {
            id: editStudent ? editStudent.id : Date.now(),
            name,
            status,
            present: status === 'Present',
            date,
            day
        };
        if (editStudent) onUpdate(studentObj);
        else onAdd(studentObj);

        setName("");
        setStatus("");

    }
    return (
        <form onSubmit={handleSubmit} className='login-form'>
            <input type="text" value={name} onChange={(e) => { setName(e.target.value) }} placeholder='Student Name' />
            <select value={status} onChange={e => setStatus(e.target.value)}>
                <option>Present</option>
                <option>Absent</option>
                <option>Leave</option>
            </select>
            <button type='submit'>{editStudent ? 'Update Student' : "Add Student"}</button>
        </form>
    );
}

export default AddStudentForm;
