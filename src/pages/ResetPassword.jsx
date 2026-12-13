import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import PasswordInput from '../components/PasswordInput';
import { updatePassword, MIN_PASSWORD_LENGTH } from '../lib/api';
import { useAuth } from '../lib/auth/context';

// People land here from the "reset your password" email link.
export default function ResetPassword() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    setSubmitting(true);
    try {
      await updatePassword(password);
      navigate('/app', { replace: true });
    } catch (err) {
      setFormError(err.message);
      setSubmitting(false);
    }
  };

  if (loading) return <AuthLayout title="Reset your password"><p className="field-hint">Checking your link…</p></AuthLayout>;

  if (!session) {
    return (
      <AuthLayout title="This link has expired">
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, lineHeight: 1.6, marginBottom: 18 }}>
          Password reset links only work once and expire after a while. Request a new one and use it straight away.
        </p>
        <Link to="/forgot-password" className="btn btn-primary btn-block">Send a new link</Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Choose a new password">
      <form onSubmit={handleSubmit} noValidate>
        {formError && <div className="form-alert form-alert-error" role="alert">{formError}</div>}
        <div className="field">
          <label htmlFor="new-password" className="field-label">New password</label>
          <PasswordInput
            id="new-password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            invalid={Boolean(error)}
            describedBy={error ? 'new-password-error' : 'new-password-hint'}
          />
          {error ? (
            <div id="new-password-error" className="field-error">{error}</div>
          ) : (
            <div id="new-password-hint" className="field-hint">Must be at least {MIN_PASSWORD_LENGTH} characters</div>
          )}
        </div>
        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Saving…' : 'Save password and continue'}
        </button>
      </form>
    </AuthLayout>
  );
}