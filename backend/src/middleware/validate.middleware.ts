import { Request, Response, NextFunction } from 'express';
import { ZodError, ZodType } from 'zod';
import { sendError } from '../utils/responseHandler';

export const validateRequest = (schema: {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (schema.body) {
        req.body = await schema.body.parseAsync(req.body);
      }
      if (schema.query) {
        req.query = await schema.query.parseAsync(req.query) as Request['query'];
      }
      if (schema.params) {
        req.params = await schema.params.parseAsync(req.params) as Request['params'];
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const formattedErrors = error.issues.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }));
        return sendError(res, 400, 'Validation Error', formattedErrors);
      }
      return sendError(res, 400, 'Invalid request data');
    }
  };
};
