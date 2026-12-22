const Post = require('../models/Post');
const { aliasForUser } = require('../utils/alias');

const MAX_POSTS = 50;

const format = (post, userId) => ({
  id: post._id.toString(),
  alias: post.alias,
  body: post.body,
  category: post.category,
  likeCount: post.likes.length,
  liked: post.likes.some((id) => id.toString() === String(userId)),
  mine: post.userId.toString() === String(userId),
  createdAt: post.createdAt.toISOString()
});

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getPosts = async (req, res, next) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category && Post.CATEGORIES.includes(category)) filter.category = category;
    if (q && typeof q === 'string' && q.trim()) filter.body = { $regex: escapeRegex(q.trim().slice(0, 100)), $options: 'i' };

    const posts = await Post.find(filter).sort({ createdAt: -1 }).limit(MAX_POSTS);
    return res.status(200).json({ posts: posts.map((p) => format(p, req.userId)) });
  } catch (error) {
    next(error);
  }
};

const createPost = async (req, res, next) => {
  try {
    const post = await Post.create({
      userId: req.userId,
      alias: aliasForUser(req.userId),
      body: req.body.body,
      category: req.body.category || 'General'
    });
    return res.status(201).json({ message: 'Post shared successfully', post: format(post, req.userId) });
  } catch (error) {
    next(error);
  }
};

const toggleLike = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const liked = post.likes.some((id) => id.toString() === String(req.userId));
    const update = liked ? { $pull: { likes: req.userId } } : { $addToSet: { likes: req.userId } };
    const updated = await Post.findByIdAndUpdate(post._id, update, { new: true });
    return res.status(200).json({ post: format(updated, req.userId) });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPosts, createPost, toggleLike };
