const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.uploadAttachment = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded.' });
        }

        const { taskId } = req.params;

        const attachment = await prisma.attachment.create({
            data: {
                taskId: parseInt(taskId),
                userId: req.user.id,
                fileName: req.file.originalname,
                filePath: req.file.path
            }
        });

        res.status(201).json(attachment);
    } catch (error) {
        next(error);
    }
};
