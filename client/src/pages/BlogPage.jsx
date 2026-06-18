import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FiSearch, FiTag, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { postsAPI } from '../services/api';
import PostCard from '../components/blog/PostCard';
import Spinner from '../components/common/Spinner';

const BlogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [tags, setTags] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);

  const search = searchParams.get('search') || '';
  const tag = searchParams.get('tag') || '';
  const page = parseInt(searchParams.get('page') || '1');

  const [searchInput, setSearchInput] = useState(search);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 9 };
      if (search) params.search = search;
      if (tag) params.tag = tag;
      const { data } = await postsAPI.getAll(params);
      setPosts(data.posts);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search, tag]);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  useEffect(() => {
    postsAPI.getTags().then(({ data }) => setTags(data.tags)).catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (searchInput.trim()) params.search = searchInput.trim();
    if (tag) params.tag = tag;
    setSearchParams(params);
  };

  const setTag = (t) => {
    const params = {};
    if (t) params.tag = t;
    if (search) params.search = search;
    setSearchParams(params);
  };

  const setPage = (p) => {
    const params = {};
    if (search) params.search = search;
    if (tag) params.tag = tag;
    params.page = p;
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const hasFilters = search || tag;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink-900 dark:text-white mb-2">
          All Stories
        </h1>
        <p className="text-ink-500 dark:text-ink-400">
          Discover ideas from writers around the world
        </p>
      </div>

      {/* Search & Filters */}
      <div className="card p-4 mb-8 space-y-4">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <FiSearch size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search posts..."
              className="input-field pl-9"
            />
          </div>
          <button type="submit" className="btn-primary px-4 py-2.5">Search</button>
          {hasFilters && (
            <button type="button" onClick={clearFilters} className="btn-secondary px-3 py-2.5" title="Clear filters">
              <FiX size={16} />
            </button>
          )}
        </form>

        {tags.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1 text-xs text-ink-500 dark:text-ink-400">
              <FiTag size={12} /> Topics:
            </span>
            <button
              onClick={() => setTag('')}
              className={`tag-pill ${!tag ? 'bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400' : ''}`}
            >
              All
            </button>
            {tags.map(({ _id, count }) => (
              <button
                key={_id}
                onClick={() => setTag(_id)}
                className={`tag-pill ${tag === _id ? 'bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400' : ''}`}
              >
                {_id} ({count})
              </button>
            ))}
          </div>
        )}

        {hasFilters && (
          <div className="flex items-center gap-2 pt-1 text-sm text-ink-500 dark:text-ink-400 flex-wrap">
            <span>Active filters:</span>
            {search && (
              <span className="flex items-center gap-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded-full text-xs">
                Search: "{search}"
                <button onClick={() => { setSearchInput(''); setSearchParams(tag ? { tag } : {}); }}>
                  <FiX size={12} />
                </button>
              </span>
            )}
            {tag && (
              <span className="flex items-center gap-1 bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400 px-2 py-0.5 rounded-full text-xs">
                Tag: #{tag}
                <button onClick={() => setTag('')}><FiX size={12} /></button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Posts */}
      {loading ? (
        <div className="flex justify-center py-20"><Spinner size="lg" /></div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <FiSearch size={36} className="mx-auto text-ink-300 dark:text-ink-600 mb-4" />
          <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-white mb-2">No posts found</h2>
          <p className="text-ink-500 dark:text-ink-400 mb-5">
            {hasFilters ? 'Try different search terms or clear the filters.' : 'No posts have been published yet.'}
          </p>
          {hasFilters && (
            <button onClick={clearFilters} className="btn-secondary">Clear filters</button>
          )}
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-ink-500 dark:text-ink-400">
              {pagination.total} {pagination.total === 1 ? 'post' : 'posts'} found
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page <= 1}
                className="btn-secondary px-3 py-2 disabled:opacity-40"
              >
                <FiChevronLeft size={16} />
              </button>
              {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                .filter((p) => Math.abs(p - page) <= 2)
                .map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                      p === page
                        ? 'bg-accent-500 text-white'
                        : 'btn-secondary px-0 py-0 w-9 h-9 justify-center'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              <button
                onClick={() => setPage(page + 1)}
                disabled={page >= pagination.pages}
                className="btn-secondary px-3 py-2 disabled:opacity-40"
              >
                <FiChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BlogPage;
