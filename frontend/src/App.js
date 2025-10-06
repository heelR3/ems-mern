import React, { useEffect, useState } from 'react';
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from './api';
import EmployeeForm from './EmployeeForm';
import EditModal from './EditModal';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editTarget, setEditTarget] = useState(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('');

  async function load() {
    setLoading(true);
    try {
      const res = await fetchEmployees();
      setEmployees(res);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(emp) {
    try {
      const created = await createEmployee(emp);
      setEmployees(prev => [created, ...prev]);
    } catch (e) {
      alert('Add error: ' + e.message);
    }
  }

  async function handleUpdate(id, emp) {
    try {
      const updated = await updateEmployee(id, emp);
      setEmployees(prev => prev.map(p => (p.id === id ? updated : p)));
      setEditTarget(null);
    } catch (e) {
      alert('Update error: ' + e.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await deleteEmployee(id);
      setEmployees(prev => prev.filter(p => p.id !== id));
    } catch (e) {
      alert('Delete error: ' + e.message);
    }
  }

  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <div className="container">
      <h1>Employee Management</h1>

      <div className="top-row">
        <div style={{ flex: 1 }}>
          <EmployeeForm onAdd={handleAdd} />
        </div>
        <div className="search-box">
          <input
            placeholder="Search by name..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <>
          <table className="emp-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Position</th>
                <th style={{ width: 160 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="4">No employees found</td>
                </tr>
              ) : (
                filtered.map(emp => (
                  <tr key={emp.id}>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.position}</td>
                    <td>
                      <button onClick={() => setEditTarget(emp)}>Edit</button>
                      <button onClick={() => handleDelete(emp.id)} className="danger">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </>
      )}

      {editTarget && (
        <EditModal
          employee={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={(data) => handleUpdate(editTarget.id, data)}
        />
      )}
    </div>
  );
}

export default App;
