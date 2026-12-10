import React, { useState } from 'react';
import AuthIllustration from './AuthIllustration';
import './auth.css';

export function AuthIcon({ name, className }) {
  return <img className={className} src={'/assets/auth/icons/' + name + '.svg'} alt="" />;
}

export function AuthField({ id, label, icon, type = 'text', action, invalid, ...inputProps }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="auth-field">
      <div className="auth-field-label">
        <label htmlFor={id}>{label}</label>
        {action}
      </div>
      <div className="auth-input">
        <AuthIcon name={icon} className="auth-input-icon" />
        <input
          {...inputProps}
          id={id}
          name={id}
          type={visible ? 'text' : type}
          required
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? 'auth-error' : undefined}
        />
        {isPassword && (
          <button
            className="auth-password-toggle"
            type="button"
            aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()}
            aria-controls={id}
            onClick={() => setVisible(value => !value)}
          >
            <AuthIcon name={visible ? 'eye-off' : 'eye'} />
          </button>
        )}
      </div>
    </div>
  );
}

export function AuthSwitch({ signup }) {
  return (
    <p className="auth-switch">
      {signup
        ? <>Already have an account? <a href="/sign-in">Sign in</a></>
        : <>New organization? <a href="/sign-up">Create an account</a></>}
    </p>
  );
}

export function AuthShell({ label, title, description, badge, children, variant }) {
  return (
    <div className="auth-page">
      <div className={variant ? 'auth-card auth-card-' + variant : 'auth-card'}>
        <section className="auth-content" aria-labelledby="auth-heading">
          <div className="auth-topline">
            <p>{label}</p>
            <a href="/"><AuthIcon name="arrow-back" />Back to overview</a>
          </div>
          {badge && <span className="auth-step-badge"><AuthIcon name={badge} /></span>}
          <h1 id="auth-heading">{title}</h1>
          <p className="auth-description">{description}</p>
          {children}
        </section>
        <AuthIllustration signup={variant === 'signup'} reset={variant === 'reset'} />
      </div>
    </div>
  );
}
