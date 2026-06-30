import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { isAdmin } from '../utils/roles';
import studentService from '../services/studentService';
import Card from '../components/Card/Card';
import Button from '../components/Button/Button';
import Icon from '../components/Icon/Icon';
import Spinner from '../components/Spinner/Spinner';
import './Home.css';

/**
 * Home page: greets the user and shows student details.
 * - Admin sees aggregate stats.
 * - Student sees the directory of student records (read-only).
 */
export default function Home() {
  const { user, role, isAuthenticated } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;
    setLoading(true);
    studentService
      .getAll()
      .then(setStudents)
      .catch(() => setError('Could not load student details.'))
      .finally(() => setLoading(false));
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="home">
        <Card className="home__hero">
          <Icon name="graduation" size={48} color="var(--color-primary)" />
          <h1>Welcome to the Student Registration Portal</h1>
          <p>Register, log in, and manage student records in one place.</p>
          <div className="home__cta">
            <Link to="/register"><Button variant="primary">Register</Button></Link>
            <Link to="/login"><Button variant="secondary">Login</Button></Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="home">
      <div className="home__greeting">
        <h1>Hello, {user.username} 👋</h1>
        <p>You are signed in as <strong>{role}</strong>.</p>
      </div>

      <div className="home__stats">
        <Card><div className="stat"><Icon name="user" /><div><span className="stat__num">{students.length}</span><span className="stat__label">Total Students</span></div></div></Card>
        <Card><div className="stat"><Icon name="graduation" /><div><span className="stat__num">{new Set(students.map((s) => s.course).filter(Boolean)).size}</span><span className="stat__label">Courses</span></div></div></Card>
        <Card><div className="stat"><Icon name="dashboard" /><div><span className="stat__num">{role}</span><span className="stat__label">Your Role</span></div></div></Card>
      </div>

      {isAdmin(role) && (
        <Card className="home__admin-cta" title="Admin tools">
          <p>You have full access. Manage records from the dashboard.</p>
          <Link to="/dashboard"><Button variant="primary"><Icon name="dashboard" size={18} /> Go to Dashboard</Button></Link>
        </Card>
      )}

      <Card title="Student Details">
        {loading ? (
          <Spinner />
        ) : error ? (
          <p className="home__error">{error}</p>
        ) : students.length === 0 ? (
          <p className="home__empty">No student records yet.</p>
        ) : (
          <div className="home__table-wrap">
            <table className="home__table">
              <thead>
                <tr><th>Name</th><th>Email</th><th>Course</th><th>Year</th></tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id}>
                    <td>{s.firstName} {s.lastName}</td>
                    <td>{s.email}</td>
                    <td>{s.course || '—'}</td>
                    <td>{s.enrollmentYear || '—'}</td>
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
