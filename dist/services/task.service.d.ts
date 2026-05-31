import { CreateTaskInput, UpdateTaskInput } from '../models/task.model';
import { Task, TaskFilters, PaginatedResponse, TaskStatus, UserRole } from '../types';
export declare class TaskService {
    createTask(input: CreateTaskInput, requesterId: string, requesterOrg: string): Promise<Task>;
    getTasks(organizationId: string, userId: string, requesterRole: UserRole, filters: TaskFilters): Promise<PaginatedResponse<Task>>;
    getTaskById(id: string, organizationId: string, requesterId?: string, requesterRole?: UserRole): Promise<Task>;
    updateTask(id: string, input: UpdateTaskInput, requesterId: string, requesterRole: UserRole, organizationId: string): Promise<Task>;
    updateTaskStatus(id: string, newStatus: TaskStatus, requesterId: string, requesterRole: UserRole, organizationId: string): Promise<Task>;
    deleteTask(id: string, requesterId: string, requesterRole: UserRole, organizationId: string): Promise<void>;
    private invalidateCache;
}
export declare const taskService: TaskService;
//# sourceMappingURL=task.service.d.ts.map