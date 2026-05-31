"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskController = exports.TaskController = void 0;
const task_service_1 = require("../services/task.service");
const response_utils_1 = require("../utils/response.utils");
class TaskController {
    async create(req, res, next) {
        try {
            const user = req.user;
            const task = await task_service_1.taskService.createTask({ ...req.body, createdById: user.userId, organizationId: user.organizationId }, user.userId, user.organizationId);
            (0, response_utils_1.sendCreated)(res, task, 'Task created successfully');
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const user = req.user;
            const filters = {
                page: req.query.page ? Number(req.query.page) : 1,
                limit: req.query.limit ? Number(req.query.limit) : 10,
                status: req.query.status,
                priority: req.query.priority,
                assignee: req.query.assignee,
            };
            const result = await task_service_1.taskService.getTasks(user.organizationId, user.userId, user.role, filters);
            res.json({ success: true, ...result });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const user = req.user;
            const task = await task_service_1.taskService.getTaskById(req.params.id, user.organizationId, user.userId, user.role);
            (0, response_utils_1.sendSuccess)(res, task);
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const user = req.user;
            const task = await task_service_1.taskService.updateTask(req.params.id, req.body, user.userId, user.role, user.organizationId);
            (0, response_utils_1.sendSuccess)(res, task, 'Task updated successfully');
        }
        catch (error) {
            next(error);
        }
    }
    async updateStatus(req, res, next) {
        try {
            const user = req.user;
            const task = await task_service_1.taskService.updateTaskStatus(req.params.id, req.body.status, user.userId, user.role, user.organizationId);
            (0, response_utils_1.sendSuccess)(res, task, 'Task status updated successfully');
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            const user = req.user;
            await task_service_1.taskService.deleteTask(req.params.id, user.userId, user.role, user.organizationId);
            (0, response_utils_1.sendSuccess)(res, null, 'Task deleted successfully');
        }
        catch (error) {
            next(error);
        }
    }
}
exports.TaskController = TaskController;
exports.taskController = new TaskController();
//# sourceMappingURL=task.controller.js.map