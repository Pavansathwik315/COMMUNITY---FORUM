const express = require('express');
const router = express.Router();
const Post = require('../model/post');

// Route to get all posts from the database
router.get('/', async (req, res) => {
  try {
    // Find all posts and sort them by creation date (newest first)
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error("Error fetching posts:", err);
    res.status(500).json({ message: "Failed to fetch posts." });
  }
});

// Route to create a new post
router.post('/', async (req, res) => {
  try {
    // Set author to 'Anonymous' if the input is empty
    const author = req.body.author.trim() === '' ? 'Anonymous' : req.body.author;
    
    const newPost = new Post({
      title: req.body.title,
      content: req.body.content,
      author: author
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    console.error("Error creating new post:", err);
    res.status(500).json({ message: "Failed to create new post." });
  }
});

// Route to add a comment to a specific post
router.post('/:id/comments', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const author = req.body.author.trim() === '' ? 'Anonymous' : req.body.author;

    const newComment = {
      text: req.body.text,
      author: author,
    };

    post.comments.push(newComment);
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    console.error("Error adding comment:", err);
    res.status(500).json({ message: "Failed to add comment." });
  }
});

module.exports = router;