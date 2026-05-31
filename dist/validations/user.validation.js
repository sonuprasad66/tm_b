"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userIdSchema = exports.updateUserSchema = exports.createUserSchema = void 0;
const zod_1 = require("zod");
exports.createUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        firstName: zod_1.z.string().min(1, 'First name is required').max(100),
        lastName: zod_1.z.string().min(1, 'Last name is required').max(100),
        email: zod_1.z.string().email('Invalid email address'),
        password: zod_1.z.string()
            .min(8, 'Password must be at least 8 characters')
            .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
            .regex(/[0-9]/, 'Password must contain at least one number'),
        role: zod_1.z.enum(['ADMIN', 'MANAGER', 'MEMBER']).default('MEMBER'),
    }),
});
exports.updateUserSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid user ID'),
    }),
    body: zod_1.z.object({
        firstName: zod_1.z.string().min(1).max(100).optional(),
        lastName: zod_1.z.string().min(1).max(100).optional(),
        role: zod_1.z.enum(['ADMIN', 'MANAGER', 'MEMBER']).optional(),
    }).refine((data) => Object.keys(data).length > 0, { message: 'At least one field is required' }),
});
exports.userIdSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().uuid('Invalid user ID'),
    }),
});
//# sourceMappingURL=user.validation.js.map