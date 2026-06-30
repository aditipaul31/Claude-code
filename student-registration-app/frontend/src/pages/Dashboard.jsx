import { useEffect, useState } from 'react';
import studentService from '../services/studentService';
import Card from '../components/Card/Card';
import Button from '../components/Button/Button';
import Icon from '../components/Icon/Icon';
import Spinner from '../components/Spinner/Spinner';
import StudentForm from '../components/Form/StudentForm';
import './Dashboard.css';

/**
 * Admin dashboard: list student history + add / edit / delete.
 * Access to this route is restricted to ADMIN by ProtectedRoute, and the
 * backend independently enforces the same RBAC rules.
 */
export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    studentService
      .getAll()
      .then(setStudents)
      .catch(() => setError('Failed to load students.'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleAddClick = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleEditClick = (student) => {
    setEditing(student);
    setShowForm(true);
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      if (editing) {
        await studentService.update(editing.id, payload);
      } else {
        await studentService.create(payload);
      }
      setShowForm(false);
      setEditing(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this student record?')) return;
    try {
      await studentService.remove(id);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <div>
          <h1>Dashboard</h1>
          <p>Manage student records — view history, add, update and delete.</p>
        </div>
        {!showForm && (
          <Button variant="primary" onClick={handleAddClick}>
            <Icon name="add" size={18} /> Add Student
          </Button>
        )}
      </div>

      {error && <div className="dashboard__error">{error}</div>}

      {showForm && (
        <Card title={editing ? 'Edit Student' : 'Add New Student'}>
          <StudentForm
            initialValues={editing}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
            submitting={submitting}
          />
        </Card>
      )}

      <Card title={`Student History (${students.length})`}>
        {loading ? (
          <Spinner />
        ) : students.length === 0 ? (
          <p className="dashboard__empty">No students yet. Click “Add Student” to create one.</p>
        ) : (
          <div className="dashboard__table-wrap">
            <table className="dashboard__table">
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Email</th><th>Phone</th>
                  <th>Course</th><th>Year</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.firstName} {s.lastName}</td>
                    <td>{s.email}</td>
                    <td>{s.phone || '—'}</td>
                    <td>{s.course || '—'}</td>
                    <td>{s.enrollmentYear || '—'}</td>
                    <td className="dashboard__actions">
                      <button className="icon-btn" title="Edit" onClick={() => handleEditClick(s)}>
                        <Icon name="edit" size={16} />
                      </button>
                      <button className="icon-btn icon-btn--danger" title="Delete" onClick={() => handleDelete(s.id)}>
                        <Icon name="trash" size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
