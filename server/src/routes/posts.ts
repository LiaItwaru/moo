import express from 'express';
import { body, query, param } from 'express-validator';
import { authenticateToken } from '../middleware/auth';
import Post from '../models/Post';
import Comment from '../models/Comment';
import User from '../models/User';

const router = express.Router();

// Create a new post
router.post('/', authenticateToken, [
  body('content').trim().notEmpty().isLength({ max: 2000 }),
  body('postType').optional().isIn(['general', 'property', 'market_update', 'networking', 'success_story']),
  body('tags').optional().isArray(),
  body('images').optional().isArray(),
  body('isPublic').optional().isBoolean(),
  body('location.city').optional().trim(),
  body('location.state').optional().trim(),
  body('propertyDetails').optional().isObject()
], async (req, res) => {
  try {
    const user = await User.findById(req.user?.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.isSubscribed) {
      return res.status(403).json({ message: 'Subscription required to create posts' });
    }

    const post = new Post({
      author: user._id,
      content: req.body.content,
      postType: req.body.postType || 'general',
      tags: req.body.tags || [],
      images: req.body.images || [],
      isPublic: req.body.isPublic !== false,
      location: req.body.location,
      propertyDetails: req.body.propertyDetails
    });

    await post.save();

    // Populate author info
    await post.populate('author', 'firstName lastName profileImage userType company');

    res.status(201).json({ post });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get posts (feed)
router.get('/', authenticateToken, [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('postType').optional().isIn(['general', 'property', 'market_update', 'networking', 'success_story']),
  query('userId').optional().isMongoId(),
  query('following').optional().isBoolean()
], async (req, res) => {
  try {
    const { page = 1, limit = 20, postType, userId, following } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    let query: any = { isPublic: true };

    // Filter by post type
    if (postType) {
      query.postType = postType;
    }

    // Filter by specific user
    if (userId) {
      query.author = userId;
    }

    // Filter by following users
    if (following === 'true') {
      const currentUser = await User.findById(req.user?.userId);
      if (currentUser) {
        query.author = { $in: currentUser.following };
      }
    }

    const posts = await Post.find(query)
      .populate('author', 'firstName lastName profileImage userType company')
      .populate('likes', 'firstName lastName profileImage')
      .populate('comments')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single post
router.get('/:postId', authenticateToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId)
      .populate('author', 'firstName lastName profileImage userType company')
      .populate('likes', 'firstName lastName profileImage')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'firstName lastName profileImage'
        }
      });

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Increment view count
    post.views += 1;
    await post.save();

    res.json({ post });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update post
router.put('/:postId', authenticateToken, [
  body('content').optional().trim().isLength({ max: 2000 }),
  body('tags').optional().isArray(),
  body('images').optional().isArray(),
  body('isPublic').optional().isBoolean(),
  body('propertyDetails').optional().isObject()
], async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author.toString() !== req.user?.userId) {
      return res.status(403).json({ message: 'Not authorized to edit this post' });
    }

    // Update allowed fields
    const allowedFields = ['content', 'tags', 'images', 'isPublic', 'propertyDetails'];
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        (post as any)[field] = req.body[field];
      }
    });

    await post.save();
    await post.populate('author', 'firstName lastName profileImage userType company');

    res.json({ post });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete post
router.delete('/:postId', authenticateToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user is the author
    if (post.author.toString() !== req.user?.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    // Delete associated comments
    await Comment.deleteMany({ post: post._id });

    // Delete the post
    await Post.findByIdAndDelete(req.params.postId);

    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Like/unlike post
router.post('/:postId/like', authenticateToken, async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user?.userId;
    const isLiked = post.likes.includes(userId);

    if (isLiked) {
      // Unlike
      post.likes = post.likes.filter(id => id.toString() !== userId);
    } else {
      // Like
      post.likes.push(userId);
    }

    await post.save();
    await post.populate('likes', 'firstName lastName profileImage');

    res.json({ 
      message: isLiked ? 'Post unliked' : 'Post liked',
      likes: post.likes,
      likeCount: post.likes.length
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add comment to post
router.post('/:postId/comments', authenticateToken, [
  body('content').trim().notEmpty().isLength({ max: 500 }),
  body('parentCommentId').optional().isMongoId()
], async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = new Comment({
      post: post._id,
      author: req.user?.userId,
      content: req.body.content,
      parentComment: req.body.parentCommentId
    });

    await comment.save();
    await comment.populate('author', 'firstName lastName profileImage');

    // Add comment to post
    post.comments.push(comment._id);
    await post.save();

    res.status(201).json({ comment });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get comments for post
router.get('/:postId/comments', authenticateToken, [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'firstName lastName profileImage')
      .populate('parentComment')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Comment.countDocuments({ post: req.params.postId });

    res.json({
      comments,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search posts
router.get('/search', authenticateToken, [
  query('q').optional().trim(),
  query('postType').optional().isIn(['general', 'property', 'market_update', 'networking', 'success_story']),
  query('location').optional().trim(),
  query('tags').optional().trim(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], async (req, res) => {
  try {
    const { q, postType, location, tags, page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    let query: any = { isPublic: true };

    // Text search
    if (q) {
      query.$text = { $search: q as string };
    }

    // Filter by post type
    if (postType) {
      query.postType = postType;
    }

    // Filter by location
    if (location) {
      query['location.city'] = { $regex: location, $options: 'i' };
    }

    // Filter by tags
    if (tags) {
      query.tags = { $in: (tags as string).split(',').map(t => t.trim()) };
    }

    const posts = await Post.find(query)
      .populate('author', 'firstName lastName profileImage userType company')
      .populate('likes', 'firstName lastName profileImage')
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Search posts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
