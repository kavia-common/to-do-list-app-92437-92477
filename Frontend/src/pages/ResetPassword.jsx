import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { resetPassword } from '../api/auth';
import { required, minLength } from '../utils/validation';
import toast from 'react-hot-toast';

// PUBLIC_INTERFACE
export default function ResetPassword() {
  /** Resets password using token passed as ?token= in URL. */
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const navigate = useNavigate();

  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!required(password) || !minLength(password, 8)) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setSubmitting(true);
    try {
      await resetPassword({ token, password });
      toast.success('Password reset successful');
      navigate('/login');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Reset failed.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  if (!token) {
    return (
      <main className="container narrow">
        <section className="card">
          <h1 className="title">Invalid reset link</h1>
          <p className="subtitle">The reset token is missing or invalid.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="container narrow">
      <section className="card">
        <h1 className="title">Choose a new password</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-control">
            <label htmlFor="password">New password</label>
            <input id="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} aria-invalid={!!error} aria-describedby={error ? 'password-error' : undefined} />
            {error && <div id="password-error" className="error" role="alert">{error}</div>}
          </div>
          <button className="btn btn-primary" disabled={submitting} type="submit">
            {submitting ? 'Resetting…' : 'Reset Password'}
          </button>
        </form>
      </section>
    </main>
  );
}
