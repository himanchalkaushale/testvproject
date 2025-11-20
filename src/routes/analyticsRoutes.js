const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { verifyToken, checkProjectAccess } = require('../middlewares/auth');

const router = express.Router();

router.get('/project/:projectId', [
    verifyToken,
    checkProjectAccess
], analyticsController.getProjectAnalytics);

module.exports = router;
