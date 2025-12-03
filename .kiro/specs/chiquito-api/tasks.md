# Implementation Plan - Chiquito API

- [x] 1. Set up project structure and dependencies
  - Initialize Node.js project with TypeScript configuration
  - Install dependencies: express, zod, uuid
  - Install dev dependencies: @types/express, @types/node, @types/jest, jest, ts-jest, ts-node, fast-check, typescript
  - Configure tsconfig.json with strict mode enabled
  - Create directory structure: src/models, src/services, src/routes, src/middleware, src/data
  - _Requirements: 9.1, 9.4_

- [x] 2. Implement data models and Zod schemas
  - [x] 2.1 Create Zod schemas and TypeScript types
    - Define ContentTypeSchema, ContentItemSchema, ApiResponseSchema, SearchQuerySchema
    - Export inferred TypeScript types
    - _Requirements: 9.2, 7.1_
  
  - [x] 2.2 Write property test for ContentItem schema validation
    - **Property 1: Random content returns valid structure**
    - **Validates: Requirements 1.1, 1.4, 2.1, 2.4**
    - Generate random ContentItem objects and verify they pass schema validation

- [x] 3. Create in-memory data store with sample content
  - [x] 3.1 Implement data store module
    - Create array of ContentItem objects with authentic Chiquito content
    - Include at least 10 jokes and 10 catchphrases in Spanish
    - Initialize with UUID identifiers
    - _Requirements: 1.1, 2.1_
  
  - [x] 3.2 Write unit tests for data store initialization
    - Verify data store contains both jokes and catchphrases
    - Verify all items have valid UUIDs and required fields
    - _Requirements: 3.1_

- [x] 4. Implement ContentService layer
  - [x] 4.1 Create ContentService class with core methods
    - Implement getRandomJoke() method
    - Implement getRandomCatchphrase() method
    - Implement getAllContent() method
    - Implement searchContent(query: string) method with case-insensitive matching
    - Implement getContentById(id: string) method
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_
  
  - [x] 4.2 Write property test for random selection variety
    - **Property 2: Random selection provides variety**
    - **Validates: Requirements 1.2, 2.2**
    - Generate collection with multiple items, verify repeated calls return different items
  
  - [x] 4.3 Write property test for getAllContent idempotence
    - **Property 4: Get all content is idempotent**
    - **Validates: Requirements 3.4**
    - Verify multiple calls return same order and content
  
  - [x] 4.4 Write property test for search correctness
    - **Property 5: Search returns only matching items**
    - **Validates: Requirements 4.1, 4.2**
    - Generate random search terms and data, verify all results contain term
  
  - [x] 4.5 Write property test for case-insensitive search
    - **Property 6: Case-insensitive search equivalence**
    - **Validates: Requirements 4.2**
    - Verify different case variations return same results
  
  - [x] 4.6 Write property test for ID lookup round-trip
    - **Property 7: Get by ID round-trip**
    - **Validates: Requirements 5.1**
    - Get all content, select ID, verify getById returns same item
  
  - [x] 4.7 Write unit tests for edge cases
    - Test empty collection scenarios (no jokes, no catchphrases)
    - Test search with empty/whitespace query
    - Test getById with non-existent ID
    - _Requirements: 1.3, 2.3, 3.3, 4.3, 4.4, 5.2_

- [x] 5. Create validation middleware with Zod
  - [x] 5.1 Implement Zod validation middleware
    - Create middleware function that validates query parameters
    - Create middleware function that validates path parameters (UUID format)
    - Return 400 Bad Request with Zod error details on validation failure
    - _Requirements: 8.3, 5.3, 6.3_
  
  - [x] 5.2 Write unit tests for validation middleware
    - Test valid inputs pass through
    - Test invalid query parameters return 400
    - Test invalid UUID format returns 400
    - _Requirements: 5.3, 6.3, 8.3_

- [x] 6. Implement Express routes and controllers
  - [x] 6.1 Create route handlers for all endpoints
    - Implement GET /api/jokes/random handler
    - Implement GET /api/catchphrases/random handler
    - Implement GET /api/content handler
    - Implement GET /api/content/search handler with query validation
    - Implement GET /api/content/:id handler with UUID validation
    - _Requirements: 1.1, 2.1, 3.1, 4.1, 5.1_
  
  - [x] 6.2 Add error handling to route handlers
    - Return 404 for non-existent resources
    - Return 400 for invalid parameters
    - Return 500 for unexpected errors
    - Format all responses as JSON with ApiResponse structure
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 7.1, 7.2_
  
  - [x] 6.3 Write property test for successful response status
    - **Property 8: Successful responses have status 200**
    - **Validates: Requirements 6.1**
    - Test all successful operations return 200
  
  - [x] 6.4 Write property test for JSON response validity
    - **Property 9: Response format is valid JSON**
    - **Validates: Requirements 7.1, 7.2**
    - Verify all responses are parseable JSON with correct structure
  
  - [x] 6.5 Write property test for Content-Type header
    - **Property 10: Content-Type header is always set**
    - **Validates: Requirements 7.3**
    - Verify all responses include application/json header

- [x] 7. Configure Express application and middleware
  - [x] 7.1 Set up Express app with middleware
    - Configure express.json() middleware
    - Set up CORS if needed
    - Add Content-Type header middleware for all responses
    - Register all routes
    - Add 404 handler for undefined routes
    - Add 405 handler for invalid methods
    - Add global error handler
    - _Requirements: 7.3, 8.1, 8.2_
  
  - [x] 7.2 Write integration tests for HTTP layer
    - Test complete request/response cycles
    - Test middleware chain execution
    - Test error handling at HTTP layer
    - Test 404 for undefined endpoints
    - Test 405 for invalid methods
    - _Requirements: 6.2, 6.3, 6.4, 8.1, 8.2_

- [x] 8. Create server entry point
  - [x] 8.1 Implement server.ts with app initialization
    - Create Express app instance
    - Configure port from environment variable or default
    - Start server and log startup message
    - Export app for testing
    - _Requirements: 9.1_

- [x] 9. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Add property test for content type inclusion
  - **Property 3: Get all content includes both types**
  - **Validates: Requirements 3.1, 3.2**
  - Verify getAllContent returns both jokes and catchphrases when both exist
