import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { logger } from '../config/logger';
import { ERROR_CODES } from '../constants/error.codes';

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  logger.error('Error:', {
    message: error.message,
    stack: error.stack,
  });

  if (error instanceof AppError) {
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
    code: ERROR_CODES.INTERNAL_SERVER_ERROR,
    message: 'An unexpected error occurred',
  });
};

export const notFoundHandler = (_req: Request, res: Response): void => {
  res.status(404).json({
    status: 404,
    code: ERROR_CODES.NOT_FOUND,
    message: 'Route not found',
  });
};
