import { Task, TaskFilters, PaginatedResponse, TaskStatus, TaskPriority } from '../types';
export interface CreateTaskInput {
    title: string;
    description?: string;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate?: string;
    assigneeId?: string;
    createdById: string;
    organizationId: string;
}
export interface UpdateTaskInput {
    title?: string;
    description?: string;
    priority?: TaskPriority;
    dueDate?: string | null;
    assigneeId?: string | null;
}
export declare class TaskModel {
    private mapRow;
    create(input: CreateTaskInput): Promise<Task>;
    findById(id: string): Promise<Task | null>;
    findAll(organizationId: string, filters: TaskFilters): Promise<PaginatedResponse<Task>>;
    update(id: string, input: UpdateTaskInput): Promise<Task | null>;
    updateStatus(id: string, status: TaskStatus): Promise<Task | null>;
    delete(id: string): Promise<void>;
}
export declare const taskModel: TaskModel;
//# sourceMappingURL=task.model.d.ts.map