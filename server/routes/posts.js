const express = require('express');
const router = express.Router();
const {
  getPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  likePost,
  getTags,
  getMyPosts,
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');

router.get('/tags', getTags);
router.get('/my-posts', protect, getMyPosts);
router.get('/', getPosts);
router.get('/:id', getPost);
router.post('/', protect, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);
router.put('/:id/like', protect, likePost);

module.exports = router;
