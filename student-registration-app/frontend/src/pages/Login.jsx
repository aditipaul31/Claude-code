import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card/Card';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import './Auth.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form.username, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <Card title="Login to your account" className="auth-card">
        <form onSubmit={handleSubmit}>
          {error && <div className="auth-error">{error}</div>}
          <Input label="Username" name="username" value={form.username}
            onChange={handleChange} required />
          <Input label="Password" name="password" type="password" value={form.password}
            onChange={handleChange} required />
          <Button type="submit" variant="primary" fullWidth disabled={submitting}>
            {submitting ? 'Signing in...' : 'Login'}
          </Button>
        </form>
        <p className="auth-switch">
          Don&apos;t have an account? <Link to="/register">Register here</Link>
        </p>
        <p className="auth-hint">
          Demo admin: <strong>admin</strong> / <strong>admin123</strong>
        </p>
      </Card>
    </div>
  );
}
