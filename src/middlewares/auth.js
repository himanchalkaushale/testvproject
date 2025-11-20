const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const verifyToken = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ error: 'Access denied. No token provided.' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await prisma.user.findUnique({ where: { id: decoded.id } });

        if (!user) {
            return res.status(401).json({ error: 'Invalid token.' });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(400).json({ error: 'Invalid token.' });
    }
};

const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Access denied. Admin only.' });
    }
    next();
};

const checkProjectAccess = async (req, res, next) => {
    try {
        const projectId = parseInt(req.params.id || req.params.projectId || req.body.projectId);

        if (!projectId) {
            // If no project ID is involved in the request, skip (or handle accordingly)
            // For endpoints like creating a task, projectId is in body.
            return next();
        }

        // Check if user is owner
        const project = await prisma.project.findUnique({
            where: { id: projectId },
            include: { teams: { include: { team: { include: { members: true } } } } }
        });

        if (!project) {
            return res.status(404).json({ error: 'Project not found.' });
        }

        if (project.createdById === req.user.id || req.user.role === 'ADMIN') {
            return next();
        }

        // Check if user is in any team assigned to the project
        const isMember = project.teams.some(pt =>
            pt.team.members.some(tm => tm.userId === req.user.id)
        );

        if (!isMember) {
            return res.status(403).json({ error: 'Access denied. You are not a member of this project.' });
        }

        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error checking project access.' });
    }
};

const checkTeamAccess = async (req, res, next) => {
    try {
        const teamId = parseInt(req.params.id || req.params.teamId || req.body.teamId);

        if (!teamId) return next();

        const teamMember = await prisma.teamMember.findUnique({
            where: {
                teamId_userId: {
                    teamId: teamId,
                    userId: req.user.id
                }
            }
        });

        if (!teamMember && req.user.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Access denied. You are not a member of this team.' });
        }

        next();
    } catch (error) {
        res.status(500).json({ error: 'Server error checking team access.' });
    }
};

module.exports = {
    verifyToken,
    requireAdmin,
    checkProjectAccess,
    checkTeamAccess
};
