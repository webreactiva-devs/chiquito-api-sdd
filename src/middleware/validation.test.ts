import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validateQuery, validateUuidParam } from './validation';

describe('Validation Middleware', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let nextFunction: NextFunction;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    mockRequest = {};
    jsonMock = jest.fn();
    const typeMock = jest.fn().mockReturnThis();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock, type: typeMock });
    mockResponse = {
      status: statusMock,
      json: jsonMock,
      type: typeMock
    };
    nextFunction = jest.fn();
  });

  describe('validateQuery', () => {
    const testSchema = z.object({
      q: z.string().optional(),
      limit: z.string().optional()
    });

    it('should pass through valid query parameters', () => {
      mockRequest.query = { q: 'test', limit: '10' };
      
      const middleware = validateQuery(testSchema);
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).toHaveBeenCalled();
      expect(statusMock).not.toHaveBeenCalled();
    });

    it('should pass through empty query parameters', () => {
      mockRequest.query = {};
      
      const middleware = validateQuery(testSchema);
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).toHaveBeenCalled();
      expect(statusMock).not.toHaveBeenCalled();
    });

    it('should return 400 for invalid query parameters', () => {
      const strictSchema = z.object({
        limit: z.string().regex(/^\d+$/, 'Must be a number')
      });
      mockRequest.query = { limit: 'invalid' };
      
      const middleware = validateQuery(strictSchema);
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).not.toHaveBeenCalled();
      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        success: false,
        error: expect.stringContaining('Invalid query parameters')
      });
    });

    it('should include Zod error details in response', () => {
      const strictSchema = z.object({
        required: z.string()
      });
      mockRequest.query = {};
      
      const middleware = validateQuery(strictSchema);
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        success: false,
        error: expect.stringContaining('required')
      });
    });
  });

  describe('validateUuidParam', () => {
    it('should pass through valid UUID format', () => {
      mockRequest.params = { id: '550e8400-e29b-41d4-a716-446655440000' };
      
      const middleware = validateUuidParam('id');
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).toHaveBeenCalled();
      expect(statusMock).not.toHaveBeenCalled();
    });

    it('should return 400 for invalid UUID format', () => {
      mockRequest.params = { id: 'not-a-uuid' };
      
      const middleware = validateUuidParam('id');
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).not.toHaveBeenCalled();
      expect(statusMock).toHaveBeenCalledWith(400);
      expect(jsonMock).toHaveBeenCalledWith({
        success: false,
        error: 'Invalid id format: must be a valid UUID'
      });
    });

    it('should return 400 for empty string UUID', () => {
      mockRequest.params = { id: '' };
      
      const middleware = validateUuidParam('id');
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).not.toHaveBeenCalled();
      expect(statusMock).toHaveBeenCalledWith(400);
    });

    it('should return 400 for malformed UUID', () => {
      mockRequest.params = { id: '123-456-789' };
      
      const middleware = validateUuidParam('id');
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).not.toHaveBeenCalled();
      expect(statusMock).toHaveBeenCalledWith(400);
    });

    it('should work with custom parameter name', () => {
      mockRequest.params = { contentId: '550e8400-e29b-41d4-a716-446655440000' };
      
      const middleware = validateUuidParam('contentId');
      middleware(mockRequest as Request, mockResponse as Response, nextFunction);

      expect(nextFunction).toHaveBeenCalled();
      expect(statusMock).not.toHaveBeenCalled();
    });
  });
});
