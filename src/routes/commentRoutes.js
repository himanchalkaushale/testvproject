const express = require('express');
const commentController = require('../controllers/commentController');
const { verifyToken } = require('../middlewares/auth');

const router = express.Router({ mergeParams: true }); // mergeParams to access taskId from parent route if nested, but here we might define it as /tasks/:taskId/comments

// If we define routes as /api/tasks/:taskId/comments, we need to handle that in app.js or here.
// Let's assume we mount this at /api/comments or /api/tasks/:taskId/comments
// The prompt asked for GET /api/tasks/:taskId/comments.
// So in app.js we can mount it or just define the route here with :taskId.

router.get('/:taskId/comments', verifyToken, commentController.getComments);
// Added create comment for completeness
router.post('/:taskId/comments', verifyToken, commentController.createComment);

module.exports = router;
