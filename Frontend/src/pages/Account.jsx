import React from 'react';
import { useAuth } from '../context/AuthContext';

// PUBLIC_INTERFACE
export default function Account() {
  /** Account page showing user info; extend with editable fields if backend supports. */
  const { user } = useAuth();

  return (
    <main className="container narrow">
      <section className="card">
        <h1 className="title">Your account</h1>
        {!user ? (
          <p>Loading…</p>
        ) : (
          <div className="stack">
            <div><strong>Name:</strong> {user.name || '—'}</div>
            <div><strong>Email:</strong> {user.email || '—'}</div>
            <div><strong>Member since:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleString() : '—'}</div>
          </div>
        )}
      </section>
    </main>
  );
}
