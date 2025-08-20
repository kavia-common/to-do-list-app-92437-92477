import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// PUBLIC_INTERFACE
export default function Navbar({ theme, onToggleTheme }) {
  /** Top navigation bar with user session controls and theme toggle. */
  const { user, logout } = useAuth();

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="navbar-inner">
        <Link to="/" className="brand">To-Do</Link>
        <div className="spacer" />
        <div className="nav-links">
          {user && (
            <>
              <NavLink to="/tasks" className={({isActive}) => isActive ? 'active' : undefined}>Tasks</NavLink>
              <NavLink to="/account" className={({isActive}) => isActive ? 'active' : undefined}>Account</NavLink>
            </>
          )}
          {!user && (
            <>
              <NavLink to="/login" className={({isActive}) => isActive ? 'active' : undefined}>Login</NavLink>
              <NavLink to="/register" className={({isActive}) => isActive ? 'active' : undefined}>Register</NavLink>
            </>
          )}
        </div>
        <div className="nav-actions">
          <button
            className="btn btn-secondary"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
          {user && (
            <button className="btn btn-outline" onClick={logout} aria-label="Log out">
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
