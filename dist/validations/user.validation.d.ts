import { z } from 'zod';
export declare const createUserSchema: z.ZodObject<{
    body: z.ZodObject<{
        firstName: z.ZodString;
        lastName: z.ZodString;
        email: z.ZodString;
        password: z.ZodString;
        role: z.ZodDefault<z.ZodEnum<["ADMIN", "MANAGER", "MEMBER"]>>;
    }, "strip", z.ZodTypeAny, {
        email: string;
        firstName: string;
        lastName: string;
        password: string;
        role: "ADMIN" | "MANAGER" | "MEMBER";
    }, {
        email: string;
        firstName: string;
        lastName: string;
        password: string;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        firstName: string;
        lastName: string;
        password: string;
        role: "ADMIN" | "MANAGER" | "MEMBER";
    };
}, {
    body: {
        email: string;
        firstName: string;
        lastName: string;
        password: string;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    };
}>;
export declare const updateUserSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodEffects<z.ZodObject<{
        firstName: z.ZodOptional<z.ZodString>;
        lastName: z.ZodOptional<z.ZodString>;
        role: z.ZodOptional<z.ZodEnum<["ADMIN", "MANAGER", "MEMBER"]>>;
    }, "strip", z.ZodTypeAny, {
        firstName?: string | undefined;
        lastName?: string | undefined;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    }, {
        firstName?: string | undefined;
        lastName?: string | undefined;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    }>, {
        firstName?: string | undefined;
        lastName?: string | undefined;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    }, {
        firstName?: string | undefined;
        lastName?: string | undefined;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        firstName?: string | undefined;
        lastName?: string | undefined;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        firstName?: string | undefined;
        lastName?: string | undefined;
        role?: "ADMIN" | "MANAGER" | "MEMBER" | undefined;
    };
}>;
export declare const userIdSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
}, {
    params: {
        id: string;
    };
}>;
//# sourceMappingURL=user.validation.d.ts.map