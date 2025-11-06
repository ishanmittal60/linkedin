import mongoose from 'mongoose';

/**
 * Post Schema - Stores user posts/updates
 * Includes text content, optional image, likes, and comments
 */
const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: [true, 'Post content is required'],
      maxlength: [5000, 'Post content cannot exceed 5000 characters'],
      trim: true,
    },
    image: {
      type: String, // Cloudinary URL
      default: null,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    comments: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        text: {
          type: String,
          required: true,
          maxlength: [500, 'Comment cannot exceed 500 characters'],
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

/**
 * Populate user details when querying posts
 */
postSchema.pre(/^find/, function (next) {
  this.populate({
    path: 'user',
    select: 'name profilePicture headline',
  }).populate({
    path: 'comments.user',
    select: 'name profilePicture',
  });
  next();
});

const Post = mongoose.model('Post', postSchema);

export default Post;
