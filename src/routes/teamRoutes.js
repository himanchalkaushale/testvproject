const express = require('express');
const { check } = require('express-validator');
const teamController = require('../controllers/teamController');
const { verifyToken, checkTeamAccess } = require('../middlewares/auth');

const router = express.Router();

router.post('/', [
    verifyToken,
    check('name', 'Team name is required').not().isEmpty()
], teamController.createTeam);

router.post('/:id/members', [
    verifyToken,
    checkTeamAccess, // Only team members (or admins) can add members? Logic might need refinement to be Admin only, but for now using checkTeamAccess which allows members. 
    // Ideally only Team Admin should add members. Let's refine checkTeamAccess or add a specific check. 
    // For simplicity based on prompt, we'll stick to checkTeamAccess but maybe we should enforce Team Admin role.
    // The prompt says "Checks if the user is a member of the requested teamId".
    // I'll stick to that.
    check('userId', 'User ID is required').exists()
], teamController.addMember);

module.exports = router;
