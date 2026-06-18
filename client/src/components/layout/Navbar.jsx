import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  FiSun, FiMoon, FiMenu, FiX, FiEdit, FiUser,
  FiLogOut, FiHome, FiBookOpen, FiInfo,
} from 'react-icons/fi';
import Avatar from '../common/Avatar';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: <FiHome size={15} /> },
    { to: '/blog', label: 'Blog', icon: <FiBookOpen size={15} /> },
    { to: '/about', label: 'About', icon: <FiInfo size={15} /> },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 dark:bg-ink-900/90 backdrop-blur-md shadow-sm'
          : 'bg-white dark:bg-ink-900'
      } border-b border-ink-100 dark:border-ink-800`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center text-white font-serif font-bold text-lg group-hover:bg-accent-600 transition-colors">
              I
            </div>
            <span className="font-serif font-bold text-xl text-ink-900 dark:text-white">
              Inkwell
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-50 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400'
                      : 'text-ink-600 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800'
                  }`
                }
              >
                {icon}
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-ink-500 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
              aria-label="Toggle theme"
            >
              {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {user ? (
              <>
                <Link to="/create" className="btn-primary text-sm py-2">
                  <FiEdit size={14} />
                  Write
                </Link>

                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen((o) => !o)}
                    className="flex items-center gap-2 p-1 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                  >
                    <Avatar name={user.name} src={user.avatar} size={32} />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 card shadow-lg py-1 z-50 animate-fade-in">
                      <div className="px-4 py-2 border-b border-ink-100 dark:border-ink-700">
                        <p className="font-medium text-ink-900 dark:text-white text-sm truncate">{user.name}</p>
                        <p className="text-xs text-ink-500 dark:text-ink-400 truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-ink-700 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-700"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <FiHome size={14} /> Dashboard
                      </Link>
                      <Link
                        to="/profile"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-ink-700 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-700"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <FiUser size={14} /> Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        <FiLogOut size={14} /> Sign out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm py-2">Sign in</Link>
                <Link to="/register" className="btn-primary text-sm py-2">Get started</Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button onClick={toggle} className="p-2 rounded-lg text-ink-500 dark:text-ink-400">
              {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="p-2 rounded-lg text-ink-600 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800"
            >
              {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 animate-slide-up">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(({ to, label, icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-accent-50 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400'
                      : 'text-ink-700 dark:text-ink-300'
                  }`
                }
                onClick={() => setMobileOpen(false)}
              >
                {icon} {label}
              </NavLink>
            ))}

            <div className="pt-3 border-t border-ink-100 dark:border-ink-700">
              {user ? (
                <>
                  <div className="flex items-center gap-3 px-3 py-2 mb-2">
                    <Avatar name={user.name} src={user.avatar} size={36} />
                    <div>
                      <p className="font-medium text-sm text-ink-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-ink-500">{user.email}</p>
                    </div>
                  </div>
                  <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2.5 text-sm text-ink-700 dark:text-ink-300 rounded-lg" onClick={() => setMobileOpen(false)}>
                    <FiHome size={14} /> Dashboard
                  </Link>
                  <Link to="/create" className="flex items-center gap-2 px-3 py-2.5 text-sm text-ink-700 dark:text-ink-300 rounded-lg" onClick={() => setMobileOpen(false)}>
                    <FiEdit size={14} /> Write Post
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-2 w-full px-3 py-2.5 text-sm text-red-600 dark:text-red-400 rounded-lg">
                    <FiLogOut size={14} /> Sign out
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link to="/login" className="btn-secondary w-full justify-center" onClick={() => setMobileOpen(false)}>Sign in</Link>
                  <Link to="/register" className="btn-primary w-full justify-center" onClick={() => setMobileOpen(false)}>Get started</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Close user menu on outside click */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </header>
  );
};

export default Navbar;
