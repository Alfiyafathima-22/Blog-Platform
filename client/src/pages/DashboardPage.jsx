import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiEdit2, FiTrash2, FiEye, FiHeart, FiMessageSquare,
  FiPlus, FiTrendingUp, FiFileText, FiClock,
} from 'react-icons/fi';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/common/Spinner';
import Avatar from '../components/common/Avatar';
import { formatDate, formatRelativeTime } from '../utils/helpers';

const DashboardPage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      const { data } = await postsAPI.getMyPosts();
      setPosts(data.posts);
    } catch {
      toast.error('Failed to load your posts');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post permanently?')) return;
    try {
      await postsAPI.delete(id);
      setPosts((prev) => prev.filter((p) => p._id !== id));
      toast.success('Post deleted');
    } catch {
      toast.error('Failed to delete post');
    }
  };

  const totalViews = posts.reduce((sum, p) => sum + (p.views || 0), 0);
  const totalLikes = posts.reduce((sum, p) => sum + (p.likes?.length || 0), 0);
  const totalComments = posts.reduce((sum, p) => sum + (p.commentCount || 0), 0);

  const stats = [
    { label: 'Posts', value: posts.length, icon: <FiFileText size={18} />, color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30' },
    { label: 'Total Views', value: totalViews, icon: <FiEye size={18} />, color: 'text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30' },
    { label: 'Total Likes', value: totalLikes, icon: <FiHeart size={18} />, color: 'text-rose-500 bg-rose-100 dark:bg-rose-900/30' },
    { label: 'Comments', value: totalComments, icon: <FiMessageSquare size={18} />, color: 'text-violet-500 bg-violet-100 dark:bg-violet-900/30' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Avatar name={user.name} src={user.avatar} size={56} />
          <div>
            <h1 className="font-serif text-2xl font-bold text-ink-900 dark:text-white">{user.name}</h1>
            <p className="text-ink-500 dark:text-ink-400 text-sm">{user.email}</p>
            <p className="text-ink-400 dark:text-ink-500 text-xs mt-0.5">
              Member since {formatDate(user.createdAt)}
            </p>
          </div>
        </div>
        <Link to="/create" className="btn-primary">
          <FiPlus size={16} /> New Post
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon, color }) => (
          <div key={label} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
              <FiTrendingUp size={14} className="text-ink-300 dark:text-ink-600" />
            </div>
            <div className="font-serif text-2xl font-bold text-ink-900 dark:text-white">{value}</div>
            <div className="text-xs text-ink-500 dark:text-ink-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Posts table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-ink-100 dark:border-ink-700 flex items-center justify-between">
          <h2 className="font-serif font-semibold text-ink-900 dark:text-white">Your Posts</h2>
          {posts.length > 0 && <span className="text-sm text-ink-400 dark:text-ink-500">{posts.length} total</span>}
        </div>

        {loading ? (
          <div className="flex justify-center py-16"><Spinner /></div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16">
            <FiFileText size={36} className="mx-auto text-ink-300 dark:text-ink-600 mb-4" />
            <h3 className="font-serif text-lg font-semibold text-ink-700 dark:text-ink-300 mb-2">No posts yet</h3>
            <p className="text-ink-500 dark:text-ink-400 text-sm mb-5">Your published posts will appear here.</p>
            <Link to="/create" className="btn-primary text-sm">
              <FiPlus size={14} /> Write your first post
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-ink-50 dark:bg-ink-800/50">
                <tr>
                  {['Title', 'Status', 'Views', 'Likes', 'Comments', 'Date', 'Actions'].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-400">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100 dark:divide-ink-700">
                {posts.map((post) => (
                  <tr key={post._id} className="hover:bg-ink-50 dark:hover:bg-ink-800/30 transition-colors">
                    <td className="px-5 py-4 max-w-xs">
                      <Link
                        to={`/blog/${post._id}`}
                        className="text-sm font-medium text-ink-900 dark:text-white hover:text-accent-500 dark:hover:text-accent-400 line-clamp-2"
                      >
                        {post.title}
                      </Link>
                      {post.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {post.tags.slice(0, 2).map((t) => (
                            <span key={t} className="text-xs text-ink-400 dark:text-ink-500">#{t}</span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        post.published
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                          : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
                      }`}>
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 text-sm text-ink-600 dark:text-ink-400">
                        <FiEye size={13} /> {post.views || 0}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 text-sm text-ink-600 dark:text-ink-400">
                        <FiHeart size={13} /> {post.likes?.length || 0}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 text-sm text-ink-600 dark:text-ink-400">
                        <FiMessageSquare size={13} /> {post.commentCount || 0}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-1 text-xs text-ink-400 dark:text-ink-500">
                        <FiClock size={11} /> {formatRelativeTime(post.createdAt)}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/edit/${post._id}`}
                          className="p-1.5 text-ink-400 hover:text-accent-500 dark:hover:text-accent-400 hover:bg-accent-50 dark:hover:bg-accent-900/20 rounded transition-colors"
                          title="Edit"
                        >
                          <FiEdit2 size={14} />
                        </Link>
                        <button
                          onClick={() => handleDelete(post._id)}
                          className="p-1.5 text-ink-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
