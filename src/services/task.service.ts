import { taskModel, CreateTaskInput, UpdateTaskInput } from '../models/task.model';
import { userModel } from '../models/user.model';
import { cacheService } from '../cache/cache.service';
import { validateTransition } from '../utils/task.transitions';
import { NotFoundError, ForbiddenError } from '../utils/errors';
import { Task, TaskFilters, PaginatedResponse, TaskStatus, UserRole } from '../types';

export class TaskService {
  async createTask(input: CreateTaskInput, requesterId: string, requesterOrg: string): Promise<Task> {
    if (input.assigneeId) {
      const assignee = await userModel.findById(input.assigneeId);
      if (!assignee || assignee.organizationId !== requesterOrg) {
        throw new NotFoundError('Assignee not found in your organization');
      }
    }

    const task = await taskModel.create({ ...input, organizationId: requesterOrg });
    await this.invalidateCache(requesterOrg, requesterId, input.assigneeId);
    return task;
  }

  async getTasks(
    organizationId: string,
    userId: string,
    requesterRole: UserRole,
    filters: TaskFilters
  ): Promise<PaginatedResponse<Task>> {
    const effectiveFilters: TaskFilters = { ...filters };
    if (requesterRole === 'MEMBER') {
      effectiveFilters.assignee = userId;
    }

    const cacheKey = cacheService.buildTaskCacheKey(userId, {
      org: organizationId,
      ...effectiveFilters,
    });

    const cached = await cacheService.get<PaginatedResponse<Task>>(cacheKey);
    if (cached) return cached;

    const result = await taskModel.findAll(organizationId, effectiveFilters);
    await cacheService.set(cacheKey, result);
    return result;
  }

  async getTaskById(
    id: string,
    organizationId: string,
    requesterId?: string,
    requesterRole?: UserRole
  ): Promise<Task> {
    const task = await taskModel.findById(id);
    if (!task || task.organizationId !== organizationId) {
      throw new NotFoundError('Task not found');
    }
    if (requesterRole === 'MEMBER' && task.assigneeId !== requesterId) {
      throw new ForbiddenError('Members can only view tasks assigned to them');
    }
    return task;
  }

  async updateTask(
    id: string,
    input: UpdateTaskInput,
    requesterId: string,
    requesterRole: UserRole,
    organizationId: string
  ): Promise<Task> {
    const task = await this.getTaskById(id, organizationId, requesterId, requesterRole);

    if (requesterRole === 'MEMBER' && task.createdById !== requesterId) {
      throw new ForbiddenError('Members can only update their own tasks');
    }

    if (input.assigneeId) {
      const assignee = await userModel.findById(input.assigneeId);
      if (!assignee || assignee.organizationId !== organizationId) {
        throw new NotFoundError('Assignee not found in your organization');
      }
    }

    const updated = await taskModel.update(id, input);
    await this.invalidateCache(organizationId, requesterId, task.assigneeId);
    return updated!;
  }

  async updateTaskStatus(
    id: string,
    newStatus: TaskStatus,
    requesterId: string,
    requesterRole: UserRole,
    organizationId: string
  ): Promise<Task> {
    const task = await this.getTaskById(id, organizationId);

    const isAssignee = task.assigneeId === requesterId;
    const isManager = requesterRole === 'MANAGER' || requesterRole === 'ADMIN';

    if (!isAssignee && !isManager) {
      throw new ForbiddenError('Only the task assignee or a manager can update task status');
    }

    validateTransition(task.status, newStatus);

    const updated = await taskModel.updateStatus(id, newStatus);
    await this.invalidateCache(organizationId, requesterId, task.assigneeId);
    return updated!;
  }

  async deleteTask(
    id: string,
    requesterId: string,
    requesterRole: UserRole,
    organizationId: string
  ): Promise<void> {
    const task = await this.getTaskById(id, organizationId);

    if (requesterRole === 'MEMBER') {
      throw new ForbiddenError('Members cannot delete tasks');
    }

    await taskModel.delete(id);
    await this.invalidateCache(organizationId, requesterId, task.assigneeId);
  }

  private async invalidateCache(organizationId: string, ...userIds: (string | undefined)[]): Promise<void> {
    await cacheService.invalidateOrganizationTaskCache(organizationId);
    for (const userId of userIds) {
      if (userId) await cacheService.invalidateUserTaskCache(userId);
    }
  }
}

export const taskService = new TaskService();
