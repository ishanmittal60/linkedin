import { create } from 'zustand';

/**
 * Post Store
 * Manages posts state and operations
 */
const usePostStore = create((set) => ({
  // State
  posts: [],
  loading: false,
  error: null,

  // Actions
  setPosts: (posts) => set({ posts }),

  addPost: (post) =>
    set((state) => ({
      posts: [post, ...state.posts],
    })),

  updatePost: (postId, updatedData) =>
    set((state) => ({
      posts: state.posts.map((post) =>
        post._id === postId ? { ...post, ...updatedData } : post
      ),
    })),

  deletePost: (postId) =>
    set((state) => ({
      posts: state.posts.filter((post) => post._id !== postId),
    })),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error }),

  clearPosts: () => set({ posts: [] }),
}));

export default usePostStore;
