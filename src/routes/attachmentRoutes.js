const express = require('express');
const attachmentController = require('../controllers/attachmentController');
const { verifyToken } = require('../middlewares/auth');
const upload = require('../config/multer');

const router = express.Router();

router.post('/tasks/:taskId/attachments', verifyToken, upload.single('file'), attachmentController.uploadAttachment);

module.exports = router;
