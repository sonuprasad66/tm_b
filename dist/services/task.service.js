"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskService = exports.TaskService = void 0;
const task_model_1 = require("../models/task.model");
const user_model_1 = require("../models/user.model");
const cache_service_1 = require("../cache/cache.service");
const task_transitions_1 = require("../utils/task.transitions");
const errors_1 = require("../utils/errors");
class TaskService {
    async createTask(input, requesterId, requesterOrg) {
        if (input.assigneeId) {
            const assignee = await user_model_1.userModel.findById(input.assigneeId);
            if (!assignee || assignee.organizationId !== requesterOrg) {
                throw new errors_1.NotFoundError('Assignee not found in your organization');
            }
        }
        const task = await task_model_1.taskModel.create({ ...input, organizationId: requesterOrg });
        await this.invalidateCache(requesterOrg, requesterId, input.assigneeId);
        return task;
    }
    async getTasks(organizationId, userId, requesterRole, filters) {
        const effectiveFilters = { ...filters };
        if (requesterRole === 'MEMBER') {
            effectiveFilters.assignee = userId;
        }
        const cacheKey = cache_service_1.cacheService.buildTaskCacheKey(userId, {
            org: organizationId,
            ...effectiveFilters,
        });
        const cached = await cache_service_1.cacheService.get(cacheKey);
        if (cached)
            return cached;
        const result = await task_model_1.taskModel.findAll(organizationId, effectiveFilters);
        await cache_service_1.cacheService.set(cacheKey, result);
        return result;
    }
    async getTaskById(id, organizationId, requesterId, requesterRole) {
        const task = await task_model_1.taskModel.findById(id);
        if (!task || task.organizationId !== organizationId) {
            throw new errors_1.NotFoundError('Task not found');
        }
        if (requesterRole === 'MEMBER' && task.assigneeId !== requesterId) {
            throw new errors_1.ForbiddenError('Members can only view tasks assigned to them');
        }
        return task;
    }
    async updateTask(id, input, requesterId, requesterRole, organizationId) {
        const task = await this.getTaskById(id, organizationId, requesterId, requesterRole);
        if (requesterRole === 'MEMBER' && task.createdById !== requesterId) {
            throw new errors_1.ForbiddenError('Members can only update their own tasks');
        }
        if (input.assigneeId) {
            const assignee = await user_model_1.userModel.findById(input.assigneeId);
            if (!assignee || assignee.organizationId !== organizationId) {
                throw new errors_1.NotFoundError('Assignee not found in your organization');
            }
        }
        const updated = await task_model_1.taskModel.update(id, input);
        await this.invalidateCache(organizationId, requesterId, task.assigneeId);
        return updated;
    }
    async updateTaskStatus(id, newStatus, requesterId, requesterRole, organizationId) {
        const task = await this.getTaskById(id, organizationId);
        const isAssignee = task.assigneeId === requesterId;
        const isManager = requesterRole === 'MANAGER' || requesterRole === 'ADMIN';
        if (!isAssignee && !isManager) {
            throw new errors_1.ForbiddenError('Only the task assignee or a manager can update task status');
        }
        (0, task_transitions_1.validateTransition)(task.status, newStatus);
        const updated = await task_model_1.taskModel.updateStatus(id, newStatus);
        await this.invalidateCache(organizationId, requesterId, task.assigneeId);
        return updated;
    }
    async deleteTask(id, requesterId, requesterRole, organizationId) {
        const task = await this.getTaskById(id, organizationId);
        if (requesterRole === 'MEMBER') {
            throw new errors_1.ForbiddenError('Members cannot delete tasks');
        }
        await task_model_1.taskModel.delete(id);
        await this.invalidateCache(organizationId, requesterId, task.assigneeId);
    }
    async invalidateCache(organizationId, ...userIds) {
        await cache_service_1.cacheService.invalidateOrganizationTaskCache(organizationId);
        for (const userId of userIds) {
            if (userId)
                await cache_service_1.cacheService.invalidateUserTaskCache(userId);
        }
    }
}
exports.TaskService = TaskService;
exports.taskService = new TaskService();
//# sourceMappingURL=task.service.js.map