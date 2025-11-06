import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiImage, FiSend, FiX } from 'react-icons/fi';
import useAuthStore from '../store/authStore';
import usePostStore from '../store/postStore';
import api from '../utils/api';
import toast from 'react-hot-toast';

/**
 * Create Post Component
 * Allows users to create new posts with text and optional image
 */
const CreatePost = () => {
  const { user } = useAuthStore();
  const { addPost } = usePostStore();
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      toast.error('Please write something!');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('content', content);
      if (image) {
        formData.append('image', image);
      }

      const response = await api.post('/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      addPost(response.data.data.post);
      toast.success('Post created successfully! 🎉');

      // Reset form
      setContent('');
      setImage(null);
      setImagePreview(null);
    } catch (error) {
      console.error('Create post error:', error);
      toast.error(error.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6"
    >
      <div className="flex space-x-4">
        {/* User Avatar */}
        <img
          src={user?.profilePicture}
          alt={user?.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-500"
        />

        {/* Post Form */}
        <form onSubmit={handleSubmit} className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            rows="3"
          />

          {/* Image Preview */}
          {imagePreview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-4 relative"
            >
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-64 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
              >
                <FiX size={20} />
              </button>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-2">
              {/* Image Upload Button */}
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <FiImage size={20} />
                  <span className="text-sm font-medium">Photo</span>
                </motion.div>
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={loading || !content.trim()}
              whileHover={{ scale: loading ? 1 : 1.05 }}
              whileTap={{ scale: loading ? 1 : 0.95 }}
              className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-semibold transition-all shadow-lg ${
                loading || !content.trim()
                  ? 'bg-gray-300 dark:bg-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary-500 to-secondary-500 hover:shadow-xl text-white'
              }`}
            >
              <FiSend size={18} />
              <span>{loading ? 'Posting...' : 'Post'}</span>
            </motion.button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default CreatePost;
