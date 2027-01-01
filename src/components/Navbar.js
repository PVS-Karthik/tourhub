import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand-mark">
          <span className="brand-icon" aria-hidden="true">TH</span>
          <span>TourHub</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Explore India
          </NavLink>
          <NavLink to="/seasons" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Best by Month
          </NavLink>
          <NavLink to="/itineraries" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            State Itineraries
          </NavLink>
          <NavLink to="/saved" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Saved
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              Analytics &amp; CMS
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <span className="user-chip">
                {user.name}
                {user.role === 'admin' && <span className="role-badge">Admin</span>}
              </span>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
