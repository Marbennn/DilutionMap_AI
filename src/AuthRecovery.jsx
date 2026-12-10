import React, { useEffect, useState } from 'react';
import { AuthField, AuthIcon, AuthShell, AuthSwitch } from './AuthLayout';
import './auth-recovery.css';

const resendDelay = 30;

export function ForgotPassword({ email, onRequest, openPanel }) {
  const [workEmail, setWorkEmail] = useState(email || '');
  const [request, setRequest] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const hasRequest = request?.email.toLowerCase() === workEmail.trim().toLowerCase();
  const canResend = secondsLeft === 0;

  useEffect(() => {
    if (!request) return;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((request.expiresAt - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) window.clearInterval(timer);
    }, 250);
    return () => window.clearInterval(timer);
  }, [request]);

  function sendResetLink() {
    const address = workEmail.trim();
    setRequest({ email: address, expiresAt: Date.now() + resendDelay * 1000 });
    setSecondsLeft(resendDelay);
    onRequest(address);
  }

  function submit(event) {
    event.preventDefault();
    if (!hasRequest || canResend) sendResetLink();
  }

  return (
    <AuthShell
      label="Account recovery · A05"
      title="Forgot your password?"
      description="Enter your work email and we'll send recovery instructions if an account exists."
      variant="recovery"
    >
      <form className="auth-form auth-recovery-form" onSubmit={submit}>
        {hasRequest && (
          <div className="auth-recovery-notice">
            <p role="status"><AuthIcon name="recovery-check" />If an account exists for that email, you'll receive instructions shortly.</p>
            <div className="auth-recovery-notice-actions">
              <button type="submit" className="auth-text-button" disabled={!canResend}>
                <AuthIcon name="recovery-resend" />{canResend ? 'Resend link' : 'Resend in ' + secondsLeft + 's'}
              </button>
              <a href="/reset-password">Open sample reset link</a>
            </div>
          </div>
        )}
        <AuthField
          id="email"
          label="Work email*"
          icon="email"
          type="email"
          placeholder="name@company.com"
          autoComplete="email"
          value={workEmail}
          onChange={event => setWorkEmail(event.target.value)}
        />
        <button className="auth-submit" type="submit" disabled={hasRequest && !canResend}>
          <AuthIcon name="recovery-key" />Send reset link
        </button>
        <a className="auth-recovery-back" href="/sign-in">Back to sign in</a>
        <p className="auth-legal auth-recovery-support">
          Lost access to your work inbox? Contact your organization workspace owner or{' '}
          <button type="button" onClick={() => openPanel('privacy')}>support &amp; privacy team</button>.
        </p>
      </form>
      <AuthSwitch signup />
    </AuthShell>
  );
}

export function ResetPassword({ email = 'name@company.com', onComplete }) {
  const [mismatch, setMismatch] = useState(false);

  function submit(event) {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const confirmation = fields['confirm-password'];
    if (fields.password.value !== confirmation.value) {
      setMismatch(true);
      confirmation.focus();
      return;
    }
    onComplete(email);
  }

  return (
    <AuthShell
      label="Reset password"
      title="Reset your password"
      description={<>Choose a strong new password for <strong>{email}</strong>.</>}
      variant="reset"
    >
      <form className="auth-form auth-reset-form" onSubmit={submit} onChange={() => setMismatch(false)}>
        <div className="auth-fields">
          <AuthField
            id="password"
            label="New password"
            icon="recovery-lock"
            type="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="Minimum 8 characters"
          />
          <AuthField
            id="confirm-password"
            label="Confirm new password"
            icon="recovery-lock"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter password"
            invalid={mismatch}
          />
        </div>
        {mismatch && <p id="auth-error" className="auth-error" role="alert">Passwords must match.</p>}
        <button className="auth-submit" type="submit">Update password</button>
      </form>
      <AuthSwitch signup />
    </AuthShell>
  );
}
