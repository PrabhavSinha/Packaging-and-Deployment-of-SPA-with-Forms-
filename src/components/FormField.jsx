import React, { memo } from 'react';

const FormField = memo(function FormField({ label, name, type = 'text', value, placeholder, onChange, onBlur, error, rows, hint, required: req }) {
  const isTA = type === 'textarea';
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      <label className="field__label" htmlFor={name}>
        {label}{req && <span className="field__req"> *</span>}
      </label>
      {isTA
        ? <textarea id={name} name={name} rows={rows || 5} value={value} placeholder={placeholder}
            onChange={onChange} onBlur={onBlur} className="field__input field__input--ta"
            aria-invalid={Boolean(error)} />
        : <input id={name} name={name} type={type} value={value} placeholder={placeholder}
            onChange={onChange} onBlur={onBlur} className="field__input"
            aria-invalid={Boolean(error)} autoComplete={type === 'email' ? 'email' : 'off'} />
      }
      {error && <span className="field__error" role="alert">↑ {error}</span>}
      {hint && !error && <span className="field__hint">{hint}</span>}
    </div>
  );
});

export default FormField;
