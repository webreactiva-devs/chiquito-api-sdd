import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';

/**
 * Middleware factory for validating query parameters against a Zod schema
 */
export function validateQuery<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse(req.query);
      next();
    } catch (error) {
      res.type('application/json');
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: `Invalid query parameters: ${error.issues.map((e: z.ZodIssue) => `${e.path.join('.')}: ${e.message}`).join(', ')}`
        });
      } else {
        res.status(400).json({
          success: false,
          error: 'Invalid query parameters'
        });
      }
    }
  };
}

/**
 * Middleware for validating UUID format in path parameters
 */
export function validateUuidParam(paramName: string = 'id') {
  const uuidSchema = z.string().uuid();
  
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      const paramValue = req.params[paramName];
      uuidSchema.parse(paramValue);
      next();
    } catch (error) {
      res.type('application/json');
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: `Invalid ${paramName} format: must be a valid UUID`
        });
      } else {
        res.status(400).json({
          success: false,
          error: `Invalid ${paramName} format`
        });
      }
    }
  };
}
