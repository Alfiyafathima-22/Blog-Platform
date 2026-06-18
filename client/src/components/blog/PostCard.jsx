import React from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiEye, FiHeart, FiMessageSquare } from 'react-icons/fi';
import Avatar from '../common/Avatar';
import { formatDate } from '../../utils/helpers';

const PostCard = ({ post, featured = false }) => {
  if (!post) return null;

  const { _id, title, excerpt, image, author, tags, readTime, views, likes, commentCount, createdAt } = post;

  if (featured) {
    return (
      <article className="card overflow-hidden group hover:shadow-md transition-shadow duration-200">
        <div className="md:flex">
          {image && (
            <div className="md:w-2/5 flex-shrink-0 overflow-hidden">
              <img
                src={image}
                alt={title}
                className="w-full h-52 md:h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
          <div className={`p-6 flex flex-col justify-between ${image ? 'md:w-3/5' : 'w-full'}`}>
            <div>
              {tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>
              )}
              <Link to={`/blog/${_id}`}>
                <h2 className="text-xl md:text-2xl font-serif font-bold text-ink-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors mb-2 line-clamp-2">
                  {title}
                </h2>
              </Link>
              {excerpt && (
                <p className="text-ink-600 dark:text-ink-400 text-sm leading-relaxed line-clamp-3 mb-4">
                  {excerpt}
                </p>
              )}
            </div>
            <div className="flex items-center justify-between mt-4">
              <Link to={`/blog/${_id}`} className="flex items-center gap-2 group/author">
                <Avatar name={author?.name} src={author?.avatar} size={32} />
                <div>
                  <p className="text-sm font-medium text-ink-800 dark:text-ink-200">{author?.name}</p>
                  <p className="text-xs text-ink-400 dark:text-ink-500">{formatDate(createdAt)}</p>
                </div>
              </Link>
              <div className="flex items-center gap-3 text-xs text-ink-400 dark:text-ink-500">
                <span className="flex items-center gap-1"><FiClock size={11} /> {readTime}m</span>
                <span className="flex items-center gap-1"><FiEye size={11} /> {views || 0}</span>
                <span className="flex items-center gap-1"><FiHeart size={11} /> {likes?.length || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card overflow-hidden group hover:shadow-md transition-all duration-200 flex flex-col">
      {image && (
        <div className="overflow-hidden h-44">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-5 flex flex-col flex-1">
        {tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.slice(0, 3).map((tag) => (
              <Link key={tag} to={`/blog?tag=${tag}`} className="tag-pill">{tag}</Link>
            ))}
          </div>
        )}
        <Link to={`/blog/${_id}`}>
          <h3 className="font-serif font-bold text-ink-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors mb-2 line-clamp-2">
            {title}
          </h3>
        </Link>
        {excerpt && (
          <p className="text-sm text-ink-600 dark:text-ink-400 leading-relaxed line-clamp-3 flex-1 mb-4">
            {excerpt}
          </p>
        )}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-ink-100 dark:border-ink-700">
          <div className="flex items-center gap-2">
            <Avatar name={author?.name} src={author?.avatar} size={28} />
            <div>
              <p className="text-xs font-medium text-ink-800 dark:text-ink-200">{author?.name}</p>
              <p className="text-xs text-ink-400 dark:text-ink-500">{formatDate(createdAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-ink-400 dark:text-ink-500">
            <span className="flex items-center gap-1"><FiClock size={11} /> {readTime}m</span>
            <span className="flex items-center gap-1"><FiMessageSquare size={11} /> {commentCount || 0}</span>
            <span className="flex items-center gap-1"><FiHeart size={11} /> {likes?.length || 0}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
