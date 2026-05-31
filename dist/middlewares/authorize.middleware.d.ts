import { Response, NextFunction } from 'express';
import { AuthRequest, UserRole } from '../types';
export declare const authorize: (...roles: UserRole[]) => (req: AuthRequest, _res: Response, next: NextFunction) => void;
//# sourceMappingURL=authorize.middleware.d.ts.map