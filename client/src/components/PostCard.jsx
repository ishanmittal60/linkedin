import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHeart,
  FiMessageCircle,
  FiEdit2,
  FiTrash2,
  FiSend,
} from 'react-icons/fi';
import { formatRelativeTime } from '../utils/helpers';
import useAuthStore from '../store/authStore';
import usePostStore from '../store/postStore';
import api from '../utils/api';
import toast from 'react-hot-toast';

/**
 * Post Card Component
 * Displays individual post with like, comment, edit, and delete functionality
 */
const PostCard = ({ post }) => {
  const { user } = useAuthStore();
  const { updatePost, deletePost: removePost } = usePostStore();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [loading, setLoading] = useState(false);

  const isOwner = user?.id === post.user?._id;
  const isLiked = post.likes?.includes(user?.id);

  // Like/Unlike Post
  const handleLike = async () => {
    try {
      const response = await api.put(`/posts/${post._id}/like`);
      
      // Update post in store
      const updatedLikes = isLiked
        ? post.likes.filter((id) => id !== user?.id)
        : [...post.likes, user?.id];
      
      updatePost(post._id, { likes: updatedLikes });
    } catch (error) {
      console.error('Like error:', error);
      toast.error('Failed to like post');
    }
  };

  // Add Comment
  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      const response = await api.post(`/posts/${post._id}/comment`, {
        text: commentText,
      });

      updatePost(post._id, {
        comments: [...post.comments, response.data.data.comment],
      });

      setCommentText('');
      toast.success('Comment added!');
    } catch (error) {
      console.error('Comment error:', error);
      toast.error('Failed to add comment');
    }
  };

  // Delete Comment
  const handleDeleteComment = async (commentId) => {
    try {
      await api.delete(`/posts/${post._id}/comment/${commentId}`);
      
      updatePost(post._id, {
        comments: post.comments.filter((c) => c._id !== commentId),
      });

      toast.success('Comment deleted');
    } catch (error) {
      console.error('Delete comment error:', error);
      toast.error('Failed to delete comment');
    }
  };

  // Edit Post
  const handleEdit = async () => {
    if (!editContent.trim()) {
      toast.error('Post content cannot be empty');
      return;
    }

    setLoading(true);
    try {
      const response = await api.put(`/posts/${post._id}`, {
        content: editContent,
      });

      updatePost(post._id, { content: editContent });
      setIsEditing(false);
      toast.success('Post updated!');
    } catch (error) {
      console.error('Edit error:', error);
      toast.error('Failed to update post');
    } finally {
      setLoading(false);
    }
  };

  // Delete Post
  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await api.delete(`/posts/${post._id}`);
      removePost(post._id);
      toast.success('Post deleted!');
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Failed to delete post');
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 mb-6 overflow-hidden"
    >
      {/* Post Header */}
      <div className="p-6">
        <div className="flex items-start justify-between">
          <Link
            to={`/profile/${post.user?._id}`}
            className="flex items-center space-x-3 group"
          >
            <img
              src={post.user?.profilePicture}
              alt={post.user?.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-500"
            />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">
                {post.user?.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {post.user?.headline}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {formatRelativeTime(post.createdAt)}
              </p>
            </div>
          </Link>

          {/* Edit/Delete Buttons (Only for post owner) */}
          {isOwner && (
            <div className="flex items-center space-x-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsEditing(!isEditing)}
                className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
              >
                <FiEdit2 size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDelete}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <FiTrash2 size={18} />
              </motion.button>
            </div>
          )}
        </div>

        {/* Post Content */}
        <div className="mt-4">
          {isEditing ? (
            <div className="space-y-3">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none text-gray-900 dark:text-white"
                rows="3"
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleEdit}
                  disabled={loading}
                  className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors"
                >
                  {loading ? 'Saving...' : 'Save'}
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditContent(post.content);
                  }}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
              {post.content}
            </p>
          )}
        </div>

        {/* Post Image */}
        {post.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 rounded-lg overflow-hidden"
          >
            <img
              src={post.image}
              alt="Post"
              className="w-full h-auto max-h-96 object-cover"
            />
          </motion.div>
        )}

        {/* Post Stats */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
          <span>{post.likes?.length || 0} likes</span>
          <span>{post.comments?.length || 0} comments</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4 mt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLike}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              isLiked
                ? 'bg-red-50 dark:bg-red-900/20 text-red-500'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <FiHeart size={18} className={isLiked ? 'fill-current' : ''} />
            <span>Like</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all font-medium"
          >
            <FiMessageCircle size={18} />
            <span>Comment</span>
          </motion.button>
        </div>
      </div>

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 p-6"
          >
            {/* Add Comment Form */}
            <form onSubmit={handleComment} className="flex items-center space-x-3 mb-4">
              <img
                src={user?.profilePicture}
                alt={user?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                disabled={!commentText.trim()}
                className={`p-2 rounded-lg transition-colors ${
                  commentText.trim()
                    ? 'bg-primary-500 hover:bg-primary-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                }`}
              >
                <FiSend size={18} />
              </motion.button>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              {post.comments?.map((comment) => (
                <motion.div
                  key={comment._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start space-x-3 bg-white dark:bg-gray-800 p-4 rounded-lg"
                >
                  <img
                    src={comment.user?.profilePicture}
                    alt={comment.user?.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-sm text-gray-900 dark:text-white">
                        {comment.user?.name}
                      </h4>
                      {(user?.id === comment.user?._id || isOwner) && (
                        <button
                          onClick={() => handleDeleteComment(comment._id)}
                          className="text-red-500 hover:text-red-600 text-xs"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
                      {comment.text}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {formatRelativeTime(comment.createdAt)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PostCard;
