import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { required, validateEmail, minLength } from '../utils/validation';

// PUBLIC_INTERFACE
export default function Register() {
  /** Registration page for new users. */
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const e = {};
    if (!required(form.name)) e.name = 'Name is required.';
    if (!required(form.email) || !validateEmail(form.email)) e.email = 'Valid email is required.';
    if (!required(form.password) || !minLength(form.password, 8)) e.password = 'Password must be at least 8 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await register(form);
      toast.success('Account created');
      navigate('/tasks', { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.message || 'Registration failed.';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container narrow">
      <section className="card">
        <h1 className="title">Create your account</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-control">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" value={form.name} onChange={handleChange} required aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
            {errors.name && <div id="name-error" role="alert" className="error">{errors.name}</div>}
          </div>
          <div className="form-control">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
            {errors.email && <div id="email-error" role="alert" className="error">{errors.email}</div>}
          </div>
          <div className="form-control">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" value={form.password} onChange={handleChange} required aria-invalid={!!errors.password} aria-describedby={errors.password ? 'password-error' : undefined} />
            {errors.password && <div id="password-error" role="alert" className="error">{errors.password}</div>}
          </div>
          <button className="btn btn-primary btn-large" disabled={submitting} type="submit">
            {submitting ? 'Creating…' : 'Create Account'}
          </button>
          <div className="form-footer">
            <span>Already have an account? </span>
            <Link to="/login">Sign in</Link>
          </div>
        </form>
      </section>
    </main>
  );
}
