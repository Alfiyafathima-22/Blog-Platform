import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiEdit } from 'react-icons/fi';
import { postsAPI } from '../services/api';
import PostCard from '../components/blog/PostCard';
import Spinner from '../components/common/Spinner';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postsRes, tagsRes] = await Promise.all([
          postsAPI.getAll({ limit: 7 }),
          postsAPI.getTags(),
        ]);
        setPosts(postsRes.data.posts);
        setTags(tagsRes.data.tags);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const [featured, ...rest] = posts;

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-ink-50 dark:from-ink-900 to-white dark:to-ink-900 border-b border-ink-100 dark:border-ink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 rounded-full text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 bg-accent-500 rounded-full animate-pulse-slow" />
              Fresh stories every day
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-ink-900 dark:text-white leading-tight mb-6">
              Ideas worth{' '}
              <span className="text-accent-500 italic">reading</span>,<br />
              stories worth{' '}
              <span className="text-accent-500 italic">telling</span>.
            </h1>
            <p className="text-lg text-ink-600 dark:text-ink-400 leading-relaxed mb-8 max-w-xl">
              Inkwell is where curious minds share knowledge and writers find their audience.
              Read deeply. Write boldly.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/blog" className="btn-primary">
                Explore posts <FiArrowRight size={16} />
              </Link>
              {!user && (
                <Link to="/register" className="btn-secondary">
                  <FiEdit size={15} />
                  Start writing
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {loading ? (
          <div className="flex justify-center py-20"><Spinner size="lg" /></div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main content */}
            <div className="lg:col-span-3">
              {/* Featured */}
              {featured && (
                <div className="mb-10">
                  <div className="flex items-center gap-2 mb-4">
                    <FiTrendingUp className="text-accent-500" />
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">Featured</h2>
                  </div>
                  <PostCard post={featured} featured />
                </div>
              )}

              {/* Recent posts grid */}
              {rest.length > 0 && (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-serif font-bold text-xl text-ink-900 dark:text-white">Latest Posts</h2>
                    <Link to="/blog" className="text-sm text-accent-500 hover:text-accent-600 flex items-center gap-1">
                      View all <FiArrowRight size={14} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {rest.map((post) => (
                      <PostCard key={post._id} post={post} />
                    ))}
                  </div>
                </>
              )}

              {posts.length === 0 && (
                <div className="text-center py-20">
                  <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FiEdit size={28} className="text-accent-500" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-white mb-2">No posts yet</h2>
                  <p className="text-ink-500 dark:text-ink-400 mb-5">Be the first to publish something!</p>
                  <Link to={user ? '/create' : '/register'} className="btn-primary">
                    {user ? 'Write a post' : 'Get started'}
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Popular tags */}
              {tags.length > 0 && (
                <div className="card p-5">
                  <h3 className="font-serif font-semibold text-ink-900 dark:text-white mb-4">Popular topics</h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(({ _id, count }) => (
                      <Link key={_id} to={`/blog?tag=${_id}`} className="tag-pill">
                        {_id}
                        <span className="ml-1 text-ink-400">({count})</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              {!user && (
                <div className="card p-5 bg-gradient-to-br from-accent-500 to-accent-700 border-0 text-white">
                  <h3 className="font-serif font-semibold text-lg mb-2">Start writing today</h3>
                  <p className="text-accent-100 text-sm mb-4">Share your ideas with thousands of readers.</p>
                  <Link to="/register" className="inline-flex items-center gap-1.5 bg-white text-accent-600 font-medium text-sm px-4 py-2 rounded-lg hover:bg-accent-50 transition-colors">
                    Create account <FiArrowRight size={14} />
                  </Link>
                </div>
              )}

              {/* Platform stats */}
              <div className="card p-5">
                <h3 className="font-serif font-semibold text-ink-900 dark:text-white mb-4">Platform</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Stories', value: posts.length + '+' },
                    { label: 'Topics', value: tags.length + '+' },
                    { label: 'Writers', value: '∞' },
                    { label: 'Readers', value: '∞' },
                  ].map(({ label, value }) => (
                    <div key={label} className="text-center p-2 rounded-lg bg-ink-50 dark:bg-ink-700">
                      <div className="font-serif font-bold text-xl text-ink-900 dark:text-white">{value}</div>
                      <div className="text-xs text-ink-500 dark:text-ink-400">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
