import { TaskStatus } from '../types';
export declare const TASK_STATUS_TRANSITIONS: Record<TaskStatus, TaskStatus[]>;
export declare const TASK_PRIORITIES: readonly ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
export declare const TASK_STATUSES: readonly ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "BLOCKED"];
export declare const CACHE_TTL = 300;
export declare const CACHE_KEY_PREFIX = "tasks:user:";
//# sourceMappingURL=task.constants.d.ts.map