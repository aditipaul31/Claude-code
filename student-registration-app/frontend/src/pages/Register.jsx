import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card/Card';
import Input from '../components/Input/Input';
import Button from '../components/Button/Button';
import './Auth.css';

/**
 * Student self-registration page. Creates a STUDENT account and logs in.
 */
export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.username.trim()) next.username = 'Username is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Invalid email';
    if (form.password.length < 6) next.password = 'Min 6 characters';
    if (form.password !== form.confirm) next.confirm = 'Passwords do not match';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      await register(form.username, form.email, form.password);
      navigate('/'); // go to home after successful registration
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <Card title="Create a student account" className="auth-card">
        <form onSubmit={handleSubmit}>
          {apiError && <div className="auth-error">{apiError}</div>}
          <Input label="Username" name="username" value={form.username}
            onChange={handleChange} required error={errors.username} />
          <Input label="Email" name="email" type="email" value={form.email}
            onChange={handleChange} required error={errors.email} />
          <Input label="Password" name="password" type="password" value={form.password}
            onChange={handleChange} required error={errors.password} />
          <Input label="Confirm Password" name="confirm" type="password" value={form.confirm}
            onChange={handleChange} required error={errors.confirm} />
          <Button type="submit" variant="primary" fullWidth disabled={submitting}>
            {submitting ? 'Creating account...' : 'Register'}
          </Button>
        </form>
        <p className="auth-switch">
          Already registered? <Link to="/login">Login here</Link>
        </p>
      </Card>
    </div>
  );
}
