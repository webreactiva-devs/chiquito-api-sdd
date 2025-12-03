import { z } from 'zod';

// Zod schemas for runtime validation
export const ContentTypeSchema = z.enum(['joke', 'catchphrase']);

export const ContentItemSchema = z.object({
  id: z.string().uuid(),
  type: ContentTypeSchema,
  text: z.string().min(1)
});

export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.string().optional()
});

export const SearchQuerySchema = z.object({
  q: z.string().optional()
});

// TypeScript types inferred from Zod schemas
export type ContentType = z.infer<typeof ContentTypeSchema>;
export type ContentItem = z.infer<typeof ContentItemSchema>;
export type SearchQuery = z.infer<typeof SearchQuerySchema>;

export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
