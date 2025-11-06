import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiRefreshCw } from 'react-icons/fi';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import useAuthStore from '../store/authStore';
import usePostStore from '../store/postStore';
import api from '../utils/api';
import toast from 'react-hot-toast';

/**
 * Home/Feed Page
 * Displays all posts from all users with auto-refresh capability
 */
const Home = () => {
  const { isAuthenticated } = useAuthStore();
  const { posts, setPosts, setLoading, loading } = usePostStore();
  const [refreshing, setRefreshing] = useState(false);

  // Fetch posts
  const fetchPosts = async (showToast = false) => {
    try {
      setLoading(true);
      const response = await api.get('/posts');
      setPosts(response.data.data.posts);
      
      if (showToast) {
        toast.success('Feed refreshed! ✨');
      }
    } catch (error) {
      console.error('Fetch posts error:', error);
      toast.error('Failed to load posts');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchPosts();
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchPosts();
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchPosts(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
              Your Feed
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              See what's happening in your network
            </p>
          </div>

          {/* Refresh Button */}
          <motion.button
            onClick={handleRefresh}
            disabled={refreshing || loading}
            whileHover={{ scale: refreshing || loading ? 1 : 1.05 }}
            whileTap={{ scale: refreshing || loading ? 1 : 0.95 }}
            className={`flex items-center space-x-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg shadow-lg transition-all font-medium ${
              refreshing || loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <FiRefreshCw
              className={`${refreshing || loading ? 'animate-spin' : ''}`}
              size={18}
            />
            <span className="hidden md:inline">Refresh</span>
          </motion.button>
        </motion.div>

        {/* Create Post (Only for authenticated users) */}
        {isAuthenticated && <CreatePost />}

        {/* Posts Feed */}
        {loading && posts.length === 0 ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <LoadingSkeleton key={i} />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center"
          >
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No posts yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Be the first one to share something!
            </p>
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

/**
 * Loading Skeleton Component
 */
const LoadingSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 animate-pulse">
    <div className="flex items-center space-x-4">
      <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full" />
      <div className="flex-1">
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-2" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
      </div>
    </div>
    <div className="mt-4 space-y-2">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-4/6" />
    </div>
  </div>
);

export default Home;
