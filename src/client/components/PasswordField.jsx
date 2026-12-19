import React, { useId, useState } from 'react';

function PasswordField({
  id,
  name,
  label,
  autoComplete,
  value,
  onChange,
  required = false,
  minLength,
  enterKeyHint = 'done',
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const warningId = `${inputId}-visibility-warning`;
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-field">
      <label htmlFor={inputId} className="form-label text-uppercase small fw-bold">
        {label}
      </label>
      <div className="password-field__control">
        <input
          type={visible ? 'text' : 'password'}
          className="form-control"
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          enterKeyHint={enterKeyHint}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
        />
        <button
          type="button"
          className="password-field__toggle"
          aria-pressed={visible}
          aria-controls={inputId}
          aria-describedby={warningId}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? 'Hide password' : 'Show password'}
        </button>
      </div>
      <span id={warningId} className="visually-hidden">
        Warning: this will display your password on the screen.
      </span>
    </div>
  );
}

export default PasswordField;
