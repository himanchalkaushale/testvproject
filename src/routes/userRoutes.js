const express = require('express');
const userController = require('../controllers/userController');
const { verifyToken, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

router.get('/me', verifyToken, userController.getMe);
router.get('/', verifyToken, requireAdmin, userController.getAllUsers);

module.exports = router;
