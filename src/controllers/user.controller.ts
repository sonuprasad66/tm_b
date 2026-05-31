import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { userService } from '../services/user.service';
import { sendCreated, sendSuccess } from '../utils/response.utils';

export class UserController {
  async getAll(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await userService.getOrganizationUsers(req.user!.organizationId);
      sendSuccess(res, users);
    } catch (error) {
      next(error);
    }
  }

  async getAssignable(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const users = await userService.getAssignableUsers(req.user!.organizationId);
      sendSuccess(res, users);
    } catch (error) {
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await userService.createUser(req.body, req.user!.organizationId);
      sendCreated(res, user, 'User created successfully');
    } catch (error) {
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const user = await userService.updateUser(
        req.params.id,
        req.body,
        req.user!.organizationId,
        req.user!.userId
      );
      sendSuccess(res, user, 'User updated successfully');
    } catch (error) {
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      await userService.deleteUser(req.params.id, req.user!.organizationId, req.user!.userId);
      sendSuccess(res, null, 'User deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

export const userController = new UserController();
