import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
export declare class UserController {
    getAll(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    getAssignable(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    create(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    update(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
}
export declare const userController: UserController;
//# sourceMappingURL=user.controller.d.ts.map