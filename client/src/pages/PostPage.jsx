import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  FiClock, FiEye, FiHeart, FiEdit2, FiTrash2,
  FiArrowLeft, FiShare2, FiBookmark,
} from 'react-icons/fi';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import CommentsSection from '../components/comments/CommentsSection';
import PostCard from '../components/blog/PostCard';
import Avatar from '../components/common/Avatar';
import Spinner from '../components/common/Spinner';
import { formatDate } from '../utils/helpers';

const PostPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchPost();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const { data } = await postsAPI.getOne(id);
      setPost(data.post);
      setRelatedPosts(data.relatedPosts || []);
      setLikesCount(data.post.likes?.length || 0);
      if (user) {
        setLiked(data.post.likes?.some((l) => l === user._id || l._id === user._id));
      }
    } catch (err) {
      if (err.response?.status === 404) {
        navigate('/404', { replace: true });
      } else {
        toast.error('Failed to load post');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) { toast.info('Sign in to like posts'); return; }
    try {
      const { data } = await postsAPI.like(id);
      setLiked(data.liked);
      setLikesCount(data.likesCount);
    } catch {
      toast.error('Failed to update like');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this post permanently?')) return;
    setDeleting(true);
    try {
      await postsAPI.delete(id);
      toast.success('Post deleted');
      navigate('/dashboard');
    } catch {
      toast.error('Failed to delete post');
      setDeleting(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!post) return null;

  const isAuthor = user && post.author?._id === user._id;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Main article */}
        <article className="lg:col-span-3 min-w-0">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-ink-500 dark:text-ink-400 hover:text-accent-500 mb-6">
            <FiArrowLeft size={14} /> Back to Blog
          </Link>

          {/* Tags */}
          {post.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <Link key={tag} to={`/blog?tag=${tag}`} className="tag-pill">{tag}</Link>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-ink-900 dark:text-white leading-tight mb-5">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6 pb-6 border-b border-ink-100 dark:border-ink-800">
            <div className="flex items-center gap-3">
              <Avatar name={post.author?.name} src={post.author?.avatar} size={44} />
              <div>
                <p className="font-medium text-ink-900 dark:text-white">{post.author?.name}</p>
                <div className="flex items-center gap-3 text-xs text-ink-400 dark:text-ink-500">
                  <span>{formatDate(post.createdAt)}</span>
                  <span className="flex items-center gap-1"><FiClock size={11} /> {post.readTime} min read</span>
                  <span className="flex items-center gap-1"><FiEye size={11} /> {post.views} views</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAuthor && (
                <>
                  <Link to={`/edit/${post._id}`} className="btn-secondary text-sm py-2">
                    <FiEdit2 size={14} /> Edit
                  </Link>
                  <button
                    onClick={handleDelete}
                    disabled={deleting}
                    className="btn-danger text-sm py-2"
                  >
                    {deleting ? <Spinner size="sm" /> : <FiTrash2 size={14} />}
                    Delete
                  </button>
                </>
              )}
              <button onClick={handleShare} className="btn-ghost text-sm py-2">
                <FiShare2 size={14} /> Share
              </button>
            </div>
          </div>

          {/* Cover image */}
          {post.image && (
            <div className="mb-8 rounded-xl overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full max-h-96 object-cover" />
            </div>
          )}

          {/* Content */}
          <div className="blog-content text-base leading-relaxed">
            {post.content.split('\n').map((para, i) =>
              para.trim() ? <p key={i}>{para}</p> : <br key={i} />
            )}
          </div>

          {/* Author bio */}
          {post.author?.bio && (
            <div className="mt-10 p-6 card bg-ink-50 dark:bg-ink-800/50">
              <div className="flex items-start gap-4">
                <Avatar name={post.author.name} src={post.author.avatar} size={52} />
                <div>
                  <p className="font-medium text-ink-900 dark:text-white mb-1">{post.author.name}</p>
                  <p className="text-sm text-ink-600 dark:text-ink-400">{post.author.bio}</p>
                </div>
              </div>
            </div>
          )}

          {/* Reactions */}
          <div className="flex items-center gap-4 mt-8 pt-6 border-t border-ink-100 dark:border-ink-800">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                liked
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                  : 'btn-secondary'
              }`}
            >
              <FiHeart size={16} className={liked ? 'fill-current' : ''} />
              {liked ? 'Liked' : 'Like'} · {likesCount}
            </button>
            <button className="btn-ghost text-sm">
              <FiBookmark size={15} /> Save
            </button>
            <button onClick={handleShare} className="btn-ghost text-sm ml-auto">
              <FiShare2 size={15} /> Share
            </button>
          </div>

          {/* Comments */}
          <CommentsSection postId={id} />
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          {relatedPosts.length > 0 && (
            <div className="card p-5">
              <h3 className="font-serif font-semibold text-ink-900 dark:text-white mb-4">Related Posts</h3>
              <div className="space-y-4">
                {relatedPosts.map((rp) => (
                  <Link key={rp._id} to={`/blog/${rp._id}`} className="block group">
                    <div className="flex gap-3">
                      {rp.image && (
                        <img src={rp.image} alt={rp.title} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink-900 dark:text-white group-hover:text-accent-500 dark:group-hover:text-accent-400 line-clamp-2 transition-colors">
                          {rp.title}
                        </p>
                        <p className="text-xs text-ink-400 dark:text-ink-500 mt-1 flex items-center gap-1">
                          <FiClock size={10} /> {rp.readTime}m
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {post.tags?.length > 0 && (
            <div className="card p-5">
              <h3 className="font-serif font-semibold text-ink-900 dark:text-white mb-3">Topics</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Link key={tag} to={`/blog?tag=${tag}`} className="tag-pill">{tag}</Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default PostPage;
