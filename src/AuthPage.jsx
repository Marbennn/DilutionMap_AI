import React, { useState } from 'react';
import { AuthField, AuthIcon, AuthShell, AuthSwitch } from './AuthLayout';

export default function AuthPage({ signup, details, resetComplete, onContinue, openPanel }) {
  const [mismatch, setMismatch] = useState(false);

  function submit(event) {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    if (signup && fields.password.value !== fields['confirm-password'].value) {
      setMismatch(true);
      fields['confirm-password'].focus();
      return;
    }
    onContinue({
      email: fields.email.value,
      organization: signup ? fields.organization.value.trim() : undefined,
    });
  }

  return (
    <AuthShell
      variant={signup ? 'signup' : undefined}
      label={signup ? 'New workspace' : 'Workspace sign in'}
      title={signup ? 'Create your workspace' : 'Welcome back'}
      description={signup
        ? 'Enter your organization details and set a password to create your workspace.'
        : 'Sign in with your work email and password to access your workspace.'}
    >
      {resetComplete && <p className="auth-status" role="status">Sample password update complete.</p>}
      <form className="auth-form" onSubmit={submit} onChange={() => setMismatch(false)}>
        <div className="auth-fields">
          {signup && (
            <AuthField id="organization" label="Company / organization" icon="organization" placeholder="Metro Distributors Inc."
              autoComplete="organization" defaultValue={details?.organization} />
          )}
          <AuthField id="email" label="Work email" icon="email" type="email"
            placeholder={signup ? 'accounts@company.com' : 'name@company.com'}
            autoComplete={signup ? 'email' : 'username'} defaultValue={details?.email} />
          <AuthField id="password" label="Password" icon="lock" type="password"
            placeholder={signup ? 'Minimum 8 characters' : 'Enter your password'}
            minLength={signup ? 8 : undefined}
            autoComplete={signup ? 'new-password' : 'current-password'}
            action={!signup && <a className="auth-text-button" href="/forgot-password">Forgot password?</a>} />
          {signup && (
            <AuthField id="confirm-password" label="Confirm password" icon="lock" type="password"
              placeholder="Re-enter password" autoComplete="new-password" invalid={mismatch} />
          )}
        </div>
        {mismatch && <p id="auth-error" className="auth-error" role="alert">Passwords must match.</p>}
        {signup && (
          <p className="auth-legal">
            By continuing, you acknowledge our <button type="button" onClick={() => openPanel('terms')}>Terms of Service</button> and <button type="button" onClick={() => openPanel('privacy')}>Privacy Notice</button>.
          </p>
        )}
        <button type="submit" className="auth-submit">
          {signup ? 'Create Workspace' : 'Sign In'} <AuthIcon name="arrow-right" />
        </button>
      </form>
      <AuthSwitch signup={signup} />
    </AuthShell>
  );
}
