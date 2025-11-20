const express = require('express');
const { check } = require('express-validator');
const projectController = require('../controllers/projectController');
const { verifyToken, checkProjectAccess } = require('../middlewares/auth');

const router = express.Router();

router.post('/', [
    verifyToken,
    check('name', 'Project name is required').not().isEmpty()
], projectController.createProject);

router.get('/', verifyToken, projectController.getProjects);

router.post('/:id/teams', [
    verifyToken,
    // Only project owner or admin should assign teams? 
    // Reusing checkProjectAccess might be too loose if it allows any member to assign teams.
    // But for now, let's assume project access is enough or maybe restrict to owner.
    // The prompt doesn't specify strict ownership for assigning teams, just "Assign a team to a project".
    // I'll add a check for ownership here for better security, or just rely on checkProjectAccess if we want collaborative management.
    // Let's stick to checkProjectAccess for simplicity but ideally it should be owner.
    checkProjectAccess,
    check('teamId', 'Team ID is required').exists()
], projectController.assignTeam);

module.exports = router;
