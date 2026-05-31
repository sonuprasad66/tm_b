"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = exports.errorHandler = void 0;
const errors_1 = require("../utils/errors");
const logger_1 = require("../config/logger");
const error_codes_1 = require("../constants/error.codes");
const errorHandler = (error, _req, res, _next) => {
    logger_1.logger.error('Error:', {
        message: error.message,
        stack: error.stack,
    });
    if (error instanceof errors_1.AppError) {
        res.status(error.status).json({
            status: error.status,
            code: error.code,
            message: error.message,
            ...(error.errors && { errors: error.errors }),
        });
        return;
    }
    res.status(500).json({
        status: 500,
        code: error_codes_1.ERROR_CODES.INTERNAL_SERVER_ERROR,
        message: 'An unexpected error occurred',
    });
};
exports.errorHandler = errorHandler;
const notFoundHandler = (_req, res) => {
    res.status(404).json({
        status: 404,
        code: error_codes_1.ERROR_CODES.NOT_FOUND,
        message: 'Route not found',
    });
};
exports.notFoundHandler = notFoundHandler;
//# sourceMappingURL=error.middleware.js.map