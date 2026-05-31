export declare class AppError extends Error {
    readonly status: number;
    readonly code: string;
    readonly errors?: unknown[];
    constructor(message: string, status: number, code: string, errors?: unknown[]);
}
export declare class ValidationError extends AppError {
    constructor(message: string, errors?: unknown[]);
}
export declare class UnauthorizedError extends AppError {
    constructor(message?: string);
}
export declare class ForbiddenError extends AppError {
    constructor(message?: string);
}
export declare class NotFoundError extends AppError {
    constructor(message?: string);
}
export declare class ConflictError extends AppError {
    constructor(message: string);
}
export declare class InvalidTransitionError extends AppError {
    constructor(from: string, to: string);
}
//# sourceMappingURL=errors.d.ts.map