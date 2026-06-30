import './Input.css';

/**
 * Reusable labeled input with optional error text.
 */
export default function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  error = '',
  ...rest
}) {
  return (
    <div className="input-group">
      {label && (
        <label htmlFor={name} className="input-label">
          {label} {required && <span className="input-required">*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`input-field ${error ? 'input-field--error' : ''}`}
        {...rest}
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}
