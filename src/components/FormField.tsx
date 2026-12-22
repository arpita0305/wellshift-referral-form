
import type { ReactNode } from 'react';

type FormFieldProps = {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

function FormField({
  label,
  htmlFor,
  error,
  optional = false,
  children,
}: FormFieldProps) {
  return (
    <div className="form-group">
      <label htmlFor={htmlFor}>
        {label}
        {optional ? (
          <span className="optional"> (Optional)</span>
        ) : (
          <span> *</span>
        )}
      </label>

      {children}

      {error && (
        <small className="error">{error}</small>
      )}
    </div>
  );
}

export default FormField;
