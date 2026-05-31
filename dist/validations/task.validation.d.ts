import { z } from 'zod';
export declare const createTaskSchema: z.ZodObject<{
    body: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        priority: z.ZodDefault<z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>>;
        status: z.ZodDefault<z.ZodEnum<["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "BLOCKED"]>>;
        dueDate: z.ZodOptional<z.ZodEffects<z.ZodString, string, string>>;
        assigneeId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED";
        priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
        assigneeId?: string | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    }, {
        title: string;
        status?: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED" | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assigneeId?: string | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        title: string;
        status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED";
        priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
        assigneeId?: string | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    };
}, {
    body: {
        title: string;
        status?: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED" | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assigneeId?: string | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    };
}>;
export declare const updateTaskSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        priority: z.ZodOptional<z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>>;
        dueDate: z.ZodOptional<z.ZodEffects<z.ZodString, string, string>>;
        assigneeId: z.ZodNullable<z.ZodOptional<z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        title?: string | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assigneeId?: string | null | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    }, {
        title?: string | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assigneeId?: string | null | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        title?: string | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assigneeId?: string | null | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        title?: string | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assigneeId?: string | null | undefined;
        description?: string | undefined;
        dueDate?: string | undefined;
    };
}>;
export declare const updateTaskStatusSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        status: z.ZodEnum<["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "BLOCKED"]>;
    }, "strip", z.ZodTypeAny, {
        status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED";
    }, {
        status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED";
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED";
    };
}, {
    params: {
        id: string;
    };
    body: {
        status: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED";
    };
}>;
export declare const taskQuerySchema: z.ZodObject<{
    query: z.ZodObject<{
        page: z.ZodOptional<z.ZodEffects<z.ZodString, number, string>>;
        limit: z.ZodOptional<z.ZodEffects<z.ZodString, number, string>>;
        status: z.ZodOptional<z.ZodEnum<["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "BLOCKED"]>>;
        priority: z.ZodOptional<z.ZodEnum<["LOW", "MEDIUM", "HIGH", "CRITICAL"]>>;
        assignee: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        status?: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED" | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assignee?: string | undefined;
        page?: number | undefined;
        limit?: number | undefined;
    }, {
        status?: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED" | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assignee?: string | undefined;
        page?: string | undefined;
        limit?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    query: {
        status?: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED" | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assignee?: string | undefined;
        page?: number | undefined;
        limit?: number | undefined;
    };
}, {
    query: {
        status?: "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE" | "BLOCKED" | undefined;
        priority?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | undefined;
        assignee?: string | undefined;
        page?: string | undefined;
        limit?: string | undefined;
    };
}>;
export declare const taskIdSchema: z.ZodObject<{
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
//# sourceMappingURL=task.validation.d.ts.map