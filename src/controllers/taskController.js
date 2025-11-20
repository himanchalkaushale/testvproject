const { PrismaClient } = require('@prisma/client');
const { validationResult } = require('express-validator');
const prisma = new PrismaClient();

exports.createTask = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { title, description, projectId, priority, category, status, startDate, endDate } = req.body;

        const task = await prisma.task.create({
            data: {
                title,
                description,
                projectId: parseInt(projectId),
                priority,
                category,
                status,
                createdById: req.user.id
            }
        });

        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

exports.addDependency = async (req, res, next) => {
    try {
        const { id } = req.params; // Task ID (blocked task)
        const { blockerId } = req.body;

        const dependency = await prisma.taskDependency.create({
            data: {
                blockedId: parseInt(id),
                blockerId: parseInt(blockerId)
            }
        });

        res.status(201).json(dependency);
    } catch (error) {
        next(error);
    }
};

exports.addAssignee = async (req, res, next) => {
    try {
        const { id } = req.params; // Task ID
        const { userId } = req.body;

        const assignee = await prisma.taskAssignee.create({
            data: {
                taskId: parseInt(id),
                userId: parseInt(userId)
            }
        });

        res.status(201).json(assignee);
    } catch (error) {
        next(error);
    }
};
