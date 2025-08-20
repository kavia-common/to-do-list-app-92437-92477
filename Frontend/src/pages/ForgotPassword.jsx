import React, { useState } from 'react';
import { requestPasswordReset } from '../api/auth';
import { validateEmail, required } from '../utils/validation';
import toast from 'react-hot-toast';

// PUBLIC_INTERFACE
export default function ForgotPassword() {
  /** Allows user to request password reset email. */
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!required(email) || !validateEmail(email)) {
      setError('Please provide a valid email.');
      return;
    }
    setSubmitting(true);
    try {
      await requestPasswordReset(email);
      toast.success('If that email exists, a reset link was sent.');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Request failed.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container narrow">
      <section className="card">
        <h1 className="title">Reset your password</h1>
        <p className="subtitle">Enter your email to receive a reset link.</p>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-control">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} aria-invalid={!!error} aria-describedby={error ? 'email-error' : undefined} />
            {error && <div id="email-error" role="alert" className="error">{error}</div>}
          </div>
          <button className="btn btn-primary" disabled={submitting} type="submit">
            {submitting ? 'Sending…' : 'Send Reset Link'}
          </button>
        </form>
      </section>
    </main>
  );
}
