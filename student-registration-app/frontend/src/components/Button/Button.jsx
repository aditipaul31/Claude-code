import './Button.css';

/**
 * Reusable button.
 * variant: 'primary' | 'secondary' | 'danger' | 'ghost'
 */
export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  fullWidth = false,
  disabled = false,
  onClick,
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, fullWidth ? 'btn--full' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
