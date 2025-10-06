import React, { useState } from 'react';

function EditModal({ employee, onClose, onSave }) {
  const [name, setName] = useState(employee.name);
  const [email, setEmail] = useState(employee.email);
  const [position, setPosition] = useState(employee.position);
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

  async function handleSave(evn) {
    evn.preventDefault();
    if (!validate()) return;
    await onSave({ name: name.trim(), email: email.trim(), position: position.trim() });
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Edit Employee</h3>
        <form onSubmit={handleSave} className="form">
          <label>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} />
          {errors.name && <div className="field-error">{errors.name}</div>}

          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
          {errors.email && <div className="field-error">{errors.email}</div>}

          <label>Position</label>
          <input value={position} onChange={e => setPosition(e.target.value)} />
          {errors.position && <div className="field-error">{errors.position}</div>}

          <div style={{ marginTop: 12 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={onClose} className="secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModal;
