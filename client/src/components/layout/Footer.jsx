import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="border-t border-ink-100 dark:border-ink-800 bg-white dark:bg-ink-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 bg-accent-500 rounded-lg flex items-center justify-center text-white font-serif font-bold">
                I
              </div>
              <span className="font-serif font-bold text-lg text-ink-900 dark:text-white">Inkwell</span>
            </div>
            <p className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed">
              A platform for writers and readers to share ideas, stories, and knowledge.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-ink-900 dark:text-white mb-3 uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/blog', label: 'All Posts' },
                { to: '/about', label: 'About' },
                { to: '/register', label: 'Start Writing' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-ink-500 dark:text-ink-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter hint */}
          <div>
            <h3 className="text-sm font-semibold text-ink-900 dark:text-white mb-3 uppercase tracking-wider">
              Stay in the loop
            </h3>
            <p className="text-sm text-ink-500 dark:text-ink-400 mb-4">
              Create an account to follow writers and never miss a post.
            </p>
            <Link to="/register" className="btn-primary text-sm">
              Join Inkwell
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-ink-100 dark:border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-400 dark:text-ink-500 flex items-center gap-1">
            Made with <FiHeart size={12} className="text-accent-500" /> by Inkwell
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-ink-400 dark:text-ink-500 hover:text-ink-700 dark:hover:text-ink-300 transition-colors">
              <FiGithub size={18} />
            </a>
            <a href="#" className="text-ink-400 dark:text-ink-500 hover:text-ink-700 dark:hover:text-ink-300 transition-colors">
              <FiTwitter size={18} />
            </a>
          </div>
          <p className="text-xs text-ink-400 dark:text-ink-500">
            © {new Date().getFullYear()} Inkwell. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
