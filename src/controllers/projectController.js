const { PrismaClient } = require('@prisma/client');
const { validationResult } = require('express-validator');
const prisma = new PrismaClient();

exports.createProject = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name, description, parentId, startDate, endDate } = req.body;

        const project = await prisma.project.create({
            data: {
                name,
                description,
                parentId: parentId ? parseInt(parentId) : null,
                startDate: startDate ? new Date(startDate) : null,
                endDate: endDate ? new Date(endDate) : null,
                createdById: req.user.id
            }
        });

        res.status(201).json(project);
    } catch (error) {
        next(error);
    }
};

exports.getProjects = async (req, res, next) => {
    try {
        // List projects where user is owner OR member of an assigned team
        const projects = await prisma.project.findMany({
            where: {
                OR: [
                    { createdById: req.user.id },
                    {
                        teams: {
                            some: {
                                team: {
                                    members: {
                                        some: {
                                            userId: req.user.id
                                        }
                                    }
                                }
                            }
                        }
                    }
                ]
            },
            include: {
                teams: { include: { team: true } }
            }
        });

        res.json(projects);
    } catch (error) {
        next(error);
    }
};

exports.assignTeam = async (req, res, next) => {
    try {
        const { id } = req.params; // Project ID
        const { teamId } = req.body;

        const projectTeam = await prisma.projectTeam.create({
            data: {
                projectId: parseInt(id),
                teamId: parseInt(teamId)
            }
        });

        res.status(201).json(projectTeam);
    } catch (error) {
        next(error);
    }
};
