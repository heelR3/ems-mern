import React, { useState } from 'react';

function EmployeeForm({ onAdd }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = 'Name required';
    if (!email.trim()) e.email = 'Email required';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !re.test(email)) e.email = 'Invalid email';
    if (!position.trim()) e.position = 'Position required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    await onAdd({ name: name.trim(), email: email.trim(), position: position.trim() });
    setName(''); setEmail(''); setPosition(''); setErrors({});
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add Employee</h2>

      <label>Name</label>
      <input value={name} onChange={e => setName(e.target.value)} />
      {errors.name && <div className="field-error">{errors.name}</div>}

      <label>Email</label>
      <input value={email} onChange={e => setEmail(e.target.value)} />
      {errors.email && <div className="field-error">{errors.email}</div>}

      <label>Position</label>
      <input value={position} onChange={e => setPosition(e.target.value)} />
      {errors.position && <div className="field-error">{errors.position}</div>}

      <button type="submit">Add</button>
    </form>
  );
}

export default EmployeeForm;
