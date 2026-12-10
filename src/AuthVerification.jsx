import React, { useEffect, useRef, useState } from 'react';
import { AuthIcon, AuthShell, AuthSwitch } from './AuthLayout';
import './auth-verification.css';

const sampleCode = '123456';
const resendDelay = 30;

export default function AuthVerification({ signup, email, onVerified }) {
  const input = useRef(null);
  const resendDeadline = useRef(0);
  const [code, setCode] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const isCoolingDown = resendIn > 0;

  useEffect(() => {
    if (!isCoolingDown) return;
    const timer = window.setInterval(() => {
      setResendIn(Math.max(0, Math.ceil((resendDeadline.current - Date.now()) / 1000)));
    }, 250);
    return () => window.clearInterval(timer);
  }, [isCoolingDown]);

  function updateCode(value) {
    setCode(value.replace(/[^0-9]/g, '').slice(0, 6));
    setInvalid(false);
  }

  function submit(event) {
    event.preventDefault();
    if (code !== sampleCode) {
      setInvalid(true);
      input.current.focus();
      return;
    }
    onVerified();
  }

  function resend() {
    updateCode('');
    resendDeadline.current = Date.now() + resendDelay * 1000;
    setResendIn(resendDelay);
  }

  const description = signup
    ? <>We sent a 6-digit confirmation code to <strong>{email}</strong> to finish setting up your workspace.</>
    : <>Enter the 6-digit security code sent to <strong>{email}</strong> to complete sign-in.</>;

  return (
    <AuthShell
      variant="verification"
      label={signup ? 'Email verification' : 'Two-factor auth'}
      badge="email-verified"
      title={signup ? 'Verify your email' : 'Two-factor verification'}
      description={description}
    >
      <form className="auth-form auth-verification-form" onSubmit={submit}>
        <div className="auth-field-label">
          <label htmlFor="verification-code">{signup ? '6-digit verification code' : '6-digit 2FA code'}</label>
          <button
            type="button"
            className="auth-text-button"
            onClick={() => { updateCode(sampleCode); input.current.focus(); }}
          >
            Fill sample code
          </button>
        </div>
        <div className="auth-input auth-code-input">
          <input
            ref={input}
            id="verification-code"
            name="verification-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={event => updateCode(event.target.value)}
            pattern="[0-9]{6}"
            placeholder="••••••"
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? 'verification-error' : undefined}
            required
          />
        </div>
        {invalid && <p id="verification-error" className="auth-error" role="alert">That code didn’t match. Use Fill sample code to continue.</p>}
        <button type="submit" className="auth-submit">Verify &amp; open User <AuthIcon name="arrow-right" /></button>
        <div className="auth-verification-actions">
          <a href={signup ? '/sign-up' : '/sign-in'}>
            <AuthIcon name="arrow-back" />{signup ? 'Edit details' : 'Back to sign in'}
          </a>
          <button type="button" className="auth-text-button" disabled={isCoolingDown} onClick={resend}>
            {isCoolingDown ? `Resend in ${resendIn}s` : 'Resend code'}
          </button>
        </div>
        {isCoolingDown && <p className="auth-status" role="status">The sample code is ready. Choose Fill sample code to continue.</p>}
      </form>
      <AuthSwitch signup={signup} />
    </AuthShell>
  );
}
