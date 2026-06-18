import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiSave, FiEye, FiImage, FiTag, FiX } from 'react-icons/fi';
import { postsAPI } from '../services/api';
import Spinner from '../components/common/Spinner';

const PostFormPage = ({ mode = 'create' }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = mode === 'edit';

  const [form, setForm] = useState({
    title: '',
    content: '',
    excerpt: '',
    image: '',
    tags: '',
    published: true,
  });
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      postsAPI.getOne(id)
        .then(({ data }) => {
          const p = data.post;
          setForm({
            title: p.title || '',
            content: p.content || '',
            excerpt: p.excerpt || '',
            image: p.image || '',
            tags: p.tags?.join(', ') || '',
            published: p.published !== undefined ? p.published : true,
          });
        })
        .catch(() => { toast.error('Failed to load post'); navigate('/dashboard'); })
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e, publishState) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and content are required');
      return;
    }

    setSaving(true);
    const payload = { ...form, published: publishState ?? form.published };

    try {
      if (isEdit) {
        await postsAPI.update(id, payload);
        toast.success('Post updated');
        navigate(`/blog/${id}`);
      } else {
        const { data } = await postsAPI.create(payload);
        toast.success('Post published!');
        navigate(`/blog/${data.post._id}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save post');
    } finally {
      setSaving(false);
    }
  };

  const wordCount = form.content.trim().split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen"><Spinner size="lg" /></div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="font-serif text-2xl font-bold text-ink-900 dark:text-white">
          {isEdit ? 'Edit Post' : 'New Post'}
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-400 dark:text-ink-500">
            {wordCount} words · {readTime} min read
          </span>
          <button
            type="button"
            onClick={() => setPreview((p) => !p)}
            className="btn-ghost text-sm"
          >
            <FiEye size={14} /> {preview ? 'Edit' : 'Preview'}
          </button>
        </div>
      </div>

      {preview ? (
        <div className="card p-8 animate-fade-in">
          <h1 className="font-serif text-4xl font-bold text-ink-900 dark:text-white mb-4">
            {form.title || 'Untitled'}
          </h1>
          {form.image && (
            <img src={form.image} alt="Cover" className="w-full h-64 object-cover rounded-lg mb-6" />
          )}
          {form.tags && (
            <div className="flex gap-2 mb-5 flex-wrap">
              {form.tags.split(',').map((t) => t.trim()).filter(Boolean).map((t) => (
                <span key={t} className="tag-pill">{t}</span>
              ))}
            </div>
          )}
          <div className="blog-content">
            {form.content.split('\n').map((p, i) =>
              p.trim() ? <p key={i}>{p}</p> : <br key={i} />
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={(e) => handleSubmit(e, true)} className="space-y-5">
          {/* Title */}
          <div>
            <label className="label">Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Give your post a compelling title..."
              className="input-field text-lg font-serif"
              maxLength={200}
              required
            />
            <p className="text-xs text-ink-400 dark:text-ink-500 mt-1 text-right">{form.title.length}/200</p>
          </div>

          {/* Content */}
          <div>
            <label className="label">Content *</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your story here... You can use paragraphs, and the content will be formatted automatically."
              rows={18}
              className="input-field resize-none font-mono text-sm leading-relaxed"
              required
            />
          </div>

          {/* Excerpt */}
          <div>
            <label className="label">
              Excerpt <span className="text-ink-400 dark:text-ink-500 font-normal">(optional — auto-generated if empty)</span>
            </label>
            <textarea
              name="excerpt"
              value={form.excerpt}
              onChange={handleChange}
              placeholder="A short summary shown in post cards..."
              rows={3}
              maxLength={500}
              className="input-field resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Cover image */}
            <div>
              <label className="label flex items-center gap-1.5">
                <FiImage size={13} /> Cover Image URL
              </label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://..."
                className="input-field"
              />
              {form.image && (
                <div className="mt-2 relative rounded-lg overflow-hidden h-32">
                  <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, image: '' }))}
                    className="absolute top-2 right-2 p-1 bg-black/60 text-white rounded-full hover:bg-black/80"
                  >
                    <FiX size={12} />
                  </button>
                </div>
              )}
            </div>

            {/* Tags */}
            <div>
              <label className="label flex items-center gap-1.5">
                <FiTag size={13} /> Tags
              </label>
              <input
                type="text"
                name="tags"
                value={form.tags}
                onChange={handleChange}
                placeholder="tech, tutorial, react (comma-separated)"
                className="input-field"
              />
              {form.tags && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.tags.split(',').map((t) => t.trim()).filter(Boolean).map((t) => (
                    <span key={t} className="tag-pill">{t}</span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Publish / Draft */}
          <div className="card p-4 flex items-center justify-between flex-wrap gap-4">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <div
                onClick={() => setForm((f) => ({ ...f, published: !f.published }))}
                className={`relative w-10 h-5 rounded-full transition-colors ${form.published ? 'bg-accent-500' : 'bg-ink-300 dark:bg-ink-600'}`}
              >
                <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.published ? 'translate-x-5' : ''}`} />
              </div>
              <span className="text-sm font-medium text-ink-700 dark:text-ink-300">
                {form.published ? 'Published' : 'Draft'}
              </span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => handleSubmit(e, false)}
                disabled={saving}
                className="btn-secondary text-sm py-2"
              >
                Save as draft
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary text-sm py-2"
              >
                {saving ? <Spinner size="sm" /> : <FiSave size={14} />}
                {saving ? 'Saving...' : isEdit ? 'Update Post' : 'Publish Post'}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default PostFormPage;
