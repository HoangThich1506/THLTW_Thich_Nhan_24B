
export default function Field({
  label,
  name,
  error,
  required = false,
  hint,
  children,
}) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="text-danger"> *</span>}
        </label>
      )}

      {children}

      {hint && !error && (
        <small className="form-hint">{hint}</small>
      )}

      {error && (
        <small className="form-error">{error}</small>
      )}
    </div>
  );
}
