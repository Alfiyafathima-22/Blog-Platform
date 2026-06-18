import React from 'react';
import { Link } from 'react-router-dom';
import { FiEdit, FiMessageSquare, FiUsers, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const features = [
  {
    icon: <FiEdit size={22} />,
    title: 'Write without limits',
    description:
      'A clean, distraction-free editor lets you focus on what matters — your ideas. Add tags, a cover image, and a summary to help readers find your work.',
  },
  {
    icon: <FiMessageSquare size={22} />,
    title: 'Real conversations',
    description:
      'Every post has a comments section. Readers can respond, ask questions, and start discussions. Good writing deserves good dialogue.',
  },
  {
    icon: <FiUsers size={22} />,
    title: 'A home for every voice',
    description:
      'From technical deep-dives to personal essays, Inkwell is built for all kinds of writers. Your dashboard gives you full control over your content.',
  },
];

const AboutPage = () => {
  const { user } = useAuth();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-ink-50 dark:from-ink-900 to-white dark:to-ink-900 border-b border-ink-100 dark:border-ink-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink-900 dark:text-white mb-5 leading-tight">
            Built for writers.<br />
            <span className="text-accent-500 italic">Loved by readers.</span>
          </h1>
          <p className="text-lg text-ink-600 dark:text-ink-400 leading-relaxed max-w-xl mx-auto mb-8">
            Inkwell is a full-stack blog platform where anyone can publish ideas, stories, and
            knowledge — and where every reader can join the conversation.
          </p>
          {!user && (
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/register" className="btn-primary">
                Start writing <FiArrowRight size={16} />
              </Link>
              <Link to="/blog" className="btn-secondary">
                Browse posts
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-white text-center mb-12">
          Everything you need to share your ideas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ icon, title, description }) => (
            <div key={title} className="card p-6 text-center">
              <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 text-accent-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                {icon}
              </div>
              <h3 className="font-serif font-semibold text-ink-900 dark:text-white mb-2">{title}</h3>
              <p className="text-sm text-ink-600 dark:text-ink-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="border-t border-ink-100 dark:border-ink-800 bg-ink-50 dark:bg-ink-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 text-center">
          <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-white mb-3">
            Built with the MERN stack
          </h2>
          <p className="text-ink-500 dark:text-ink-400 text-sm mb-8 max-w-lg mx-auto">
            A full-stack project demonstrating React, Node.js, Express, MongoDB, JWT auth, and RESTful APIs — production-ready architecture from end to end.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-white dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg text-sm font-medium text-ink-700 dark:text-ink-300 shadow-sm"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="font-serif text-3xl font-bold text-ink-900 dark:text-white mb-4">
            Ready to start writing?
          </h2>
          <p className="text-ink-500 dark:text-ink-400 mb-7">
            Create a free account in seconds. No credit card needed.
          </p>
          <Link to="/register" className="btn-primary text-base px-7 py-3">
            Create your account <FiArrowRight size={18} />
          </Link>
        </section>
      )}
    </div>
  );
};

export default AboutPage;
