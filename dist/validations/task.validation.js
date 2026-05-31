"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskIdSchema = exports.taskQuerySchema = exports.updateTaskStatusSchema = exports.updateTaskSchema = exports.createTaskSchema = void 0;
const zod_1 = require("zod");
const futureDate = zod_1.z.string().refine((val) => {
    const date = new Date(val);
    return date > new Date();
}, { message: 'dueDate must be a future date' });
exports.createTaskSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().min(1, 'Title is required').max(500),
        description: zod_1.z.string().max(5000).optional(),
        priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).default('MEDIUM'),
        status: zod_1.z.enum(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE', 'BLOCKED']).default('TODO'),
        dueDate: futureDate.optional(),
        assigneeId: zod_1.z.string().uuid('Invalid assignee ID').optional(),
    }),
});
exports.updateTaskSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid task ID'),
    }),
    body: zod_1.z.object({
        title: zod_1.z.string().min(1).max(500).optional(),
        description: zod_1.z.string().max(5000).optional(),
        priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).optional(),
        dueDate: futureDate.optional(),
        assigneeId: zod_1.z.string().uuid('Invalid assignee ID').optional().nullable(),
    }),
});
exports.updateTaskStatusSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid task ID'),
    }),
    body: zod_1.z.object({
        status: zod_1.z.enum(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE', 'BLOCKED'], {
            errorMap: () => ({ message: 'Invalid status value' }),
        }),
    }),
});
exports.taskQuerySchema = zod_1.z.object({
    query: zod_1.z.object({
        page: zod_1.z.string().regex(/^\d+$/).transform(Number).optional(),
        limit: zod_1.z.string().regex(/^\d+$/).transform(Number).optional(),
        status: zod_1.z.enum(['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE', 'BLOCKED']).optional(),
        priority: zod_1.z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']).optional(),
        assignee: zod_1.z.string().optional(),
    }),
});
exports.taskIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid task ID'),
    }),
});
//# sourceMappingURL=task.validation.js.map