const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getProjectAnalytics = async (req, res, next) => {
    try {
        const { projectId } = req.params;
        const pid = parseInt(projectId);

        const totalTasks = await prisma.task.count({
            where: { projectId: pid }
        });

        const tasksByStatus = await prisma.task.groupBy({
            by: ['status'],
            where: { projectId: pid },
            _count: {
                status: true
            }
        });

        const totalHours = await prisma.timeEntry.aggregate({
            where: {
                task: {
                    projectId: pid
                }
            },
            _sum: {
                hours: true
            }
        });

        res.json({
            totalTasks,
            tasksByStatus,
            totalHours: totalHours._sum.hours || 0
        });
    } catch (error) {
        next(error);
    }
};
