import { Router, Request, Response } from 'express';
import { ContentService } from '../services/contentService';
import { validateQuery, validateUuidParam } from '../middleware/validation';
import { SearchQuerySchema } from '../models/schemas';
import { ApiResponse, ContentItem } from '../models/schemas';

const router = Router();
const contentService = new ContentService();

/**
 * GET /api/jokes/random
 * Returns a random joke
 */
router.get('/jokes/random', (_req: Request, res: Response): void => {
  try {
    const joke = contentService.getRandomJoke();
    
    if (!joke) {
      res.type('application/json').status(404).json({
        success: false,
        error: 'No jokes available'
      } as ApiResponse<never>);
      return;
    }
    
    res.type('application/json').status(200).json({
      success: true,
      data: joke
    } as ApiResponse<ContentItem>);
  } catch (error) {
    res.type('application/json').status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
});

// 405 handler for /jokes/random
router.all('/jokes/random', (_req: Request, res: Response): void => {
  res.type('application/json').status(405).json({
    success: false,
    error: 'Method not allowed'
  } as ApiResponse<never>);
});

/**
 * GET /api/catchphrases/random
 * Returns a random catchphrase
 */
router.get('/catchphrases/random', (_req: Request, res: Response): void => {
  try {
    const catchphrase = contentService.getRandomCatchphrase();
    
    if (!catchphrase) {
      res.type('application/json').status(404).json({
        success: false,
        error: 'No catchphrases available'
      } as ApiResponse<never>);
      return;
    }
    
    res.type('application/json').status(200).json({
      success: true,
      data: catchphrase
    } as ApiResponse<ContentItem>);
  } catch (error) {
    res.type('application/json').status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
});

// 405 handler for /catchphrases/random
router.all('/catchphrases/random', (_req: Request, res: Response): void => {
  res.type('application/json').status(405).json({
    success: false,
    error: 'Method not allowed'
  } as ApiResponse<never>);
});

/**
 * GET /api/content
 * Returns all content items
 */
router.get('/content', (_req: Request, res: Response): void => {
  try {
    const allContent = contentService.getAllContent();
    
    res.type('application/json').status(200).json({
      success: true,
      data: allContent
    } as ApiResponse<ContentItem[]>);
  } catch (error) {
    res.type('application/json').status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
});

// 405 handler for /content (exact match)
router.all('/content', (_req: Request, res: Response): void => {
  res.type('application/json').status(405).json({
    success: false,
    error: 'Method not allowed'
  } as ApiResponse<never>);
});

/**
 * GET /api/content/search?q=<query>
 * Searches content by keyword
 */
router.get('/content/search', validateQuery(SearchQuerySchema), (req: Request, res: Response): void => {
  try {
    const query = (req.query.q as string) || '';
    const results = contentService.searchContent(query);
    
    res.type('application/json').status(200).json({
      success: true,
      data: results
    } as ApiResponse<ContentItem[]>);
  } catch (error) {
    res.type('application/json').status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
});

// 405 handler for /content/search
router.all('/content/search', (_req: Request, res: Response): void => {
  res.type('application/json').status(405).json({
    success: false,
    error: 'Method not allowed'
  } as ApiResponse<never>);
});

/**
 * GET /api/content/:id
 * Returns specific content by ID
 */
router.get('/content/:id', validateUuidParam('id'), (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const content = contentService.getContentById(id);
    
    if (!content) {
      res.type('application/json').status(404).json({
        success: false,
        error: 'Content not found'
      } as ApiResponse<never>);
      return;
    }
    
    res.type('application/json').status(200).json({
      success: true,
      data: content
    } as ApiResponse<ContentItem>);
  } catch (error) {
    res.type('application/json').status(500).json({
      success: false,
      error: 'Internal server error'
    } as ApiResponse<never>);
  }
});

// 405 handler for /content/:id
router.all('/content/:id', (_req: Request, res: Response): void => {
  res.type('application/json').status(405).json({
    success: false,
    error: 'Method not allowed'
  } as ApiResponse<never>);
});

export default router;
