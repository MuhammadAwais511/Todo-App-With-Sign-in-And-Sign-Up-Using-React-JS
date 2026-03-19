import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ theme, toggleTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const styles = {
    nav: {
      backgroundColor: theme === 'dark' ? '#111827' : '#ffffff',
      color: theme === 'dark' ? '#ffffff' : '#111827',
      padding: '12px 25px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },

    left: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#4f46e5',
      textDecoration: 'none',
    },

    right: {
      display: 'flex',
      alignItems: 'center',
      gap: '18px',
    },

    link: {
      textDecoration: 'none',
      color: theme === 'dark' ? '#e5e7eb' : '#374151',
      fontWeight: '500',
      transition: '0.2s',
    },

    button: {
      padding: '6px 12px',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '500',
    },

    logoutBtn: {
      backgroundColor: '#ef4444',
      color: '#fff',
    },

    authBtn: {
      backgroundColor: '#4f46e5',
      color: '#fff',
    },

    themeBtn: {
      padding: '6px 10px',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: theme === 'dark' ? '#374151' : '#e5e7eb',
      color: theme === 'dark' ? '#fff' : '#111827',
      fontSize: '16px',
    },
  };

  return (
    <nav style={styles.nav}>
      
      {/* Logo */}
      <Link to="/" style={styles.left}>
        📝 TodoApp
      </Link>

      {/* Right Section */}
      <div style={styles.right}>
        
        <Link to="/" style={styles.link}>
          Home
        </Link>

        {user ? (
          <>
            <Link to="/todo" style={styles.link}>
              My Todos
            </Link>

            <span style={{ fontSize: '14px', opacity: 0.8 }}>
              Hi, {user.name}
            </span>

            <button
              onClick={handleLogout}
              style={{ ...styles.button, ...styles.logoutBtn }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>
              Login
            </Link>

            <button
              onClick={() => navigate('/signup')}
              style={{ ...styles.button, ...styles.authBtn }}
            >
              Sign Up
            </button>
          </>
        )}

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={styles.themeBtn}
          title="Toggle Theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
