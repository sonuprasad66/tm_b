import { Response, NextFunction } from 'express';
import { taskService } from '../services/task.service';
import { AuthRequest } from '../types';
import { sendSuccess, sendCreated } from '../utils/response.utils';

export class TaskController {
  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!;
      const task = await taskService.createTask(
        { ...req.body, createdById: user.userId, organizationId: user.organizationId },
        user.userId,
        user.organizationId
      );
      sendCreated(res, task, 'Task created successfully');
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!;
      const filters = {
        page: req.query.page ? Number(req.query.page) : 1,
        limit: req.query.limit ? Number(req.query.limit) : 10,
        status: req.query.status as any,
        priority: req.query.priority as any,
        assignee: req.query.assignee as string,
      };
      const result = await taskService.getTasks(user.organizationId, user.userId, user.role, filters);
      res.json({ success: true, ...result });
    } catch (error) {
      next(error);
    }
  }

  async getById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!;
      const task = await taskService.getTaskById(
        req.params.id,
        user.organizationId,
        user.userId,
        user.role
      );
      sendSuccess(res, task);
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!;
      const task = await taskService.updateTask(
        req.params.id,
        req.body,
        user.userId,
        user.role,
        user.organizationId
      );
      sendSuccess(res, task, 'Task updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!;
      const task = await taskService.updateTaskStatus(
        req.params.id,
        req.body.status,
        user.userId,
        user.role,
        user.organizationId
      );
      sendSuccess(res, task, 'Task status updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = req.user!;
      await taskService.deleteTask(req.params.id, user.userId, user.role, user.organizationId);
      sendSuccess(res, null, 'Task deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export const taskController = new TaskController();
