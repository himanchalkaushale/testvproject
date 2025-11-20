const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getComments = async (req, res, next) => {
    try {
        const { taskId } = req.params;

        const comments = await prisma.comment.findMany({
            where: { taskId: parseInt(taskId) },
            include: { user: { select: { id: true, name: true } } },
            orderBy: { createdAt: 'asc' }
        });

        res.json(comments);
    } catch (error) {
        next(error);
    }
};

exports.createComment = async (req, res, next) => {
    try {
        const { taskId } = req.params;
        const { content, parentId } = req.body;

        const comment = await prisma.comment.create({
            data: {
                taskId: parseInt(taskId),
                userId: req.user.id,
                content,
                parentId: parentId ? parseInt(parentId) : null
            }
        });

        res.status(201).json(comment);
    } catch (error) {
        next(error);
    }
};
