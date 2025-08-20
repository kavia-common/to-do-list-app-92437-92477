import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { required, validateEmail } from '../utils/validation';

// PUBLIC_INTERFACE
export default function Login() {
  /** Login page allowing users to sign in with email and password. */
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/tasks';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!required(email) || !validateEmail(email)) e.email = 'Please enter a valid email address.';
    if (!required(password)) e.password = 'Password is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.message || 'Login failed. Please check your credentials.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container narrow">
      <section className="card">
        <h1 className="title">Welcome back</h1>
        <p className="subtitle">Sign in to your account</p>
        <form onSubmit={handleSubmit} noValidate aria-describedby="login-desc">
          <p id="login-desc" className="sr-only">Login form with email and password</p>
          <div className="form-control">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
            {errors.email && <div id="email-error" className="error" role="alert">{errors.email}</div>}
          </div>
          <div className="form-control">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} aria-describedby={errors.password ? 'password-error' : undefined} />
            {errors.password && <div id="password-error" className="error" role="alert">{errors.password}</div>}
          </div>
          <button className="btn btn-primary btn-large" disabled={submitting} type="submit">
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
          <div className="form-footer">
            <Link to="/forgot-password">Forgot password?</Link>
            <span> · </span>
            <Link to="/register">Create an account</Link>
          </div>
        </form>
      </section>
    </main>
  );
}
