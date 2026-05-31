"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidTransitionError = exports.ConflictError = exports.NotFoundError = exports.ForbiddenError = exports.UnauthorizedError = exports.ValidationError = exports.AppError = void 0;
const error_codes_1 = require("../constants/error.codes");
class AppError extends Error {
    constructor(message, status, code, errors) {
        super(message);
        this.status = status;
        this.code = code;
        this.errors = errors;
        Object.setPrototypeOf(this, new.target.prototype);
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
class ValidationError extends AppError {
    constructor(message, errors) {
        super(message, 400, error_codes_1.ERROR_CODES.VALIDATION_ERROR, errors);
    }
}
exports.ValidationError = ValidationError;
class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized') {
        super(message, 401, error_codes_1.ERROR_CODES.UNAUTHORIZED);
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends AppError {
    constructor(message = 'Forbidden') {
        super(message, 403, error_codes_1.ERROR_CODES.FORBIDDEN);
    }
}
exports.ForbiddenError = ForbiddenError;
class NotFoundError extends AppError {
    constructor(message = 'Resource not found') {
        super(message, 404, error_codes_1.ERROR_CODES.NOT_FOUND);
    }
}
exports.NotFoundError = NotFoundError;
class ConflictError extends AppError {
    constructor(message) {
        super(message, 409, error_codes_1.ERROR_CODES.CONFLICT);
    }
}
exports.ConflictError = ConflictError;
class InvalidTransitionError extends AppError {
    constructor(from, to) {
        super(`Invalid status transition from ${from} to ${to}`, 400, error_codes_1.ERROR_CODES.INVALID_TRANSITION);
    }
}
exports.InvalidTransitionError = InvalidTransitionError;
//# sourceMappingURL=errors.js.map