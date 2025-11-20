const { PrismaClient } = require('@prisma/client');
const { validationResult } = require('express-validator');
const prisma = new PrismaClient();

exports.createTeam = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, description } = req.body;

        const team = await prisma.team.create({
            data: {
                name,
                description,
                members: {
                    create: {
                        userId: req.user.id,
                        role: 'ADMIN'
                    }
                }
            }
        });

        res.status(201).json(team);
    } catch (error) {
        next(error);
    }
};

exports.addMember = async (req, res, next) => {
    try {
        const { id } = req.params; // Team ID
        const { userId, role } = req.body;

        const teamMember = await prisma.teamMember.create({
            data: {
                teamId: parseInt(id),
                userId: parseInt(userId),
                role: role || 'MEMBER'
            }
        });

        res.status(201).json(teamMember);
    } catch (error) {
        next(error);
    }
};
