import { useEffect, useState } from 'react';
import Input from '../Input/Input';
import Button from '../Button/Button';
import './Form.css';

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  course: '',
  enrollmentYear: '',
};

/**
 * Reusable add/edit form for a Student. Controlled internally; emits the
 * payload via onSubmit. Pass `initialValues` to switch into edit mode.
 */
export default function StudentForm({ initialValues, onSubmit, onCancel, submitting }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues(initialValues ? { ...EMPTY, ...initialValues } : EMPTY);
    setErrors({});
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!values.firstName.trim()) next.firstName = 'First name is required';
    if (!values.lastName.trim()) next.lastName = 'Last name is required';
    if (!values.email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Invalid email';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...values,
      enrollmentYear: values.enrollmentYear ? Number(values.enrollmentYear) : null,
    });
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <Input label="First Name" name="firstName" value={values.firstName}
          onChange={handleChange} required error={errors.firstName} />
        <Input label="Last Name" name="lastName" value={values.lastName}
          onChange={handleChange} required error={errors.lastName} />
      </div>

      <Input label="Email" name="email" type="email" value={values.email}
        onChange={handleChange} required error={errors.email} />

      <div className="form-row">
        <Input label="Phone" name="phone" value={values.phone} onChange={handleChange} />
        <Input label="Course" name="course" value={values.course} onChange={handleChange} />
      </div>

      <Input label="Enrollment Year" name="enrollmentYear" type="number"
        value={values.enrollmentYear} onChange={handleChange} placeholder="e.g. 2025" />

      <div className="form-actions">
        {onCancel && (
          <Button variant="secondary" onClick={onCancel} type="button">
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? 'Saving...' : initialValues ? 'Update Student' : 'Add Student'}
        </Button>
      </div>
    </form>
  );
}
