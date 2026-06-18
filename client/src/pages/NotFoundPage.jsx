import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiHome } from 'react-icons/fi';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="font-serif text-8xl font-bold text-accent-500 mb-2">404</p>
        <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-white mb-3">
          Page not found
        </h1>
        <p className="text-ink-500 dark:text-ink-400 mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button onClick={() => navigate(-1)} className="btn-secondary">
            <FiArrowLeft size={15} /> Go back
          </button>
          <Link to="/" className="btn-primary">
            <FiHome size={15} /> Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
