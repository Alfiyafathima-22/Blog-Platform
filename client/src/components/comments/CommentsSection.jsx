import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiTrash2, FiMessageSquare, FiSend } from 'react-icons/fi';
import { commentsAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';
import Spinner from '../common/Spinner';
import { formatRelativeTime } from '../../utils/helpers';

const CommentsSection = ({ postId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const { data } = await commentsAPI.getAll(postId);
      setComments(data.comments);
    } catch {
      toast.error('Failed to load comments');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setSubmitting(true);
    try {
      const { data } = await commentsAPI.add(postId, { content });
      setComments((prev) => [data.comment, ...prev]);
      setContent('');
      toast.success('Comment added');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await commentsAPI.delete(commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      toast.success('Comment deleted');
    } catch {
      toast.error('Failed to delete comment');
    }
  };

  return (
    <section className="mt-12" id="comments">
      <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-white flex items-center gap-2 mb-6">
        <FiMessageSquare className="text-accent-500" />
        Comments {comments.length > 0 && <span className="text-ink-400 dark:text-ink-500 font-sans font-normal text-base">({comments.length})</span>}
      </h2>

      {/* Comment form */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="flex gap-3">
            <Avatar name={user.name} src={user.avatar} size={36} className="flex-shrink-0 mt-1" />
            <div className="flex-1">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your thoughts..."
                rows={3}
                maxLength={1000}
                className="input-field resize-none mb-2"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-ink-400 dark:text-ink-500">{content.length}/1000</span>
                <button
                  type="submit"
                  disabled={submitting || !content.trim()}
                  className="btn-primary text-sm py-2"
                >
                  {submitting ? <Spinner size="sm" /> : <FiSend size={14} />}
                  Post comment
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="card p-5 mb-8 text-center">
          <p className="text-ink-600 dark:text-ink-400 mb-3">Sign in to join the conversation</p>
          <a href="/login" className="btn-primary text-sm inline-flex">Sign in</a>
        </div>
      )}

      {/* Comments list */}
      {loading ? (
        <div className="flex justify-center py-8"><Spinner /></div>
      ) : comments.length === 0 ? (
        <div className="text-center py-10">
          <FiMessageSquare size={32} className="mx-auto text-ink-300 dark:text-ink-600 mb-3" />
          <p className="text-ink-500 dark:text-ink-400">No comments yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          {comments.map((comment) => (
            <div key={comment._id} className="flex gap-3 group">
              <Avatar name={comment.author?.name} src={comment.author?.avatar} size={36} className="flex-shrink-0 mt-0.5" />
              <div className="flex-1 card p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-sm font-medium text-ink-900 dark:text-white">{comment.author?.name}</span>
                    <span className="text-xs text-ink-400 dark:text-ink-500 ml-2">{formatRelativeTime(comment.createdAt)}</span>
                  </div>
                  {user && user._id === comment.author?._id && (
                    <button
                      onClick={() => handleDelete(comment._id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-ink-400 hover:text-red-500 dark:hover:text-red-400"
                      title="Delete comment"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  )}
                </div>
                <p className="text-sm text-ink-700 dark:text-ink-300 leading-relaxed whitespace-pre-wrap">{comment.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CommentsSection;
