import { Request } from 'express';
export type UserRole = 'ADMIN' | 'MANAGER' | 'MEMBER';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'IN_REVIEW' | 'DONE' | 'BLOCKED';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export interface JwtPayload {
    userId: string;
    email: string;
    role: UserRole;
    organizationId: string;
}
export interface AuthRequest extends Request {
    user?: JwtPayload;
}
export interface Organization {
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: UserRole;
    organizationId: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface Task {
    id: string;
    title: string;
    description?: string;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate?: Date;
    assigneeId?: string;
    createdById: string;
    organizationId: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface RefreshToken {
    id: string;
    token: string;
    userId: string;
    expiresAt: Date;
    createdAt: Date;
}
export interface PaginationQuery {
    page?: number;
    limit?: number;
}
export interface TaskFilters extends PaginationQuery {
    status?: TaskStatus;
    priority?: TaskPriority;
    assignee?: string;
}
export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
}
export interface ErrorResponse {
    status: number;
    code: string;
    message: string;
    errors?: unknown[];
}
//# sourceMappingURL=index.d.ts.map