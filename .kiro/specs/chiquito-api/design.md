# Design Document - Chiquito API

## Overview

The Chiquito API is a TypeScript-based REST API that serves jokes and catchphrases from the Spanish comedian Chiquito de la Calzada. The API follows RESTful principles and provides endpoints for retrieving random content, searching by keywords, and accessing specific items by identifier.

The system uses an in-memory data store for simplicity and focuses on providing a clean, type-safe interface for accessing comedic content. All code, method names, and interfaces are in English, while the actual content (jokes and catchphrases) remains in Spanish.

## Architecture

The API follows a layered architecture pattern:

```
┌─────────────────────────────────────┐
│         HTTP Layer (Express)        │
│    Routes, Middleware, Validation   │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│         Service Layer               │
│    Business Logic, Filtering        │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│         Data Layer                  │
│    In-Memory Store, Data Models     │
└─────────────────────────────────────┘
```

**Technology Stack:**
- **Runtime:** Node.js
- **Language:** TypeScript (strict mode)
- **Web Framework:** Express.js
- **Validation:** Zod for runtime type validation and schema definition
- **Testing:** Jest for unit tests, fast-check for property-based testing

## Components and Interfaces

### Data Models

```typescript
import { z } from 'zod';

// Zod schemas for runtime validation
const ContentTypeSchema = z.enum(['joke', 'catchphrase']);

const ContentItemSchema = z.object({
  id: z.string().uuid(),
  type: ContentTypeSchema,
  text: z.string().min(1)
});

const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.string().optional()
});

const SearchQuerySchema = z.object({
  q: z.string().optional()
});

// TypeScript types inferred from Zod schemas
type ContentType = z.infer<typeof ContentTypeSchema>;
type ContentItem = z.infer<typeof ContentItemSchema>;
type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
type SearchQuery = z.infer<typeof SearchQuerySchema>;
```

### Service Layer

```typescript
interface ContentService {
  getRandomJoke(): ContentItem | null;
  getRandomCatchphrase(): ContentItem | null;
  getAllContent(): ContentItem[];
  searchContent(query: string): ContentItem[];
  getContentById(id: string): ContentItem | null;
}
```

### HTTP Layer

**Endpoints:**
- `GET /api/jokes/random` - Returns a random joke
- `GET /api/catchphrases/random` - Returns a random catchphrase
- `GET /api/content` - Returns all content items
- `GET /api/content/search?q=<query>` - Searches content by keyword
- `GET /api/content/:id` - Returns specific content by ID

**Request Validation:**
All incoming requests will be validated using Zod schemas:
- Query parameters validated against `SearchQuerySchema`
- Path parameters (IDs) validated as UUIDs
- Response bodies validated against appropriate schemas before sending

**Validation Middleware:**
A Zod-based validation middleware will intercept requests and return 400 Bad Request with detailed error messages for invalid inputs.

### Data Store

The data store will be an in-memory collection initialized with sample chistes and frases. The store provides methods for:
- Retrieving all items of a specific type
- Retrieving all items
- Finding items by ID
- Filtering items by search criteria

## Data Models

### ContentItem Structure

Each content item contains:
- `id`: Unique identifier (UUID format)
- `type`: Either 'joke' or 'catchphrase'
- `text`: The actual joke or catchphrase content in Spanish

### Sample Data

The system will be initialized with authentic Chiquito de la Calzada content including:
- Famous catchphrases like "¡Fistro pecador!", "No puedor", "Jarl"
- Classic jokes from his comedy routines

Note: While all code is in English, the actual content (text field) remains in Spanish to preserve the authentic humor.


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Random content returns valid structure
*For any* request for random content (joke or catchphrase), the returned item should have all required fields (id, type, text) with the correct type value matching the requested content type.
**Validates: Requirements 1.1, 1.4, 2.1, 2.4**

### Property 2: Random selection provides variety
*For any* collection with multiple items of the same type, making repeated random requests should eventually return different items (statistical distribution test).
**Validates: Requirements 1.2, 2.2**

### Property 3: Get all content includes both types
*For any* data store containing both jokes and catchphrases, requesting all content should return items of both types.
**Validates: Requirements 3.1, 3.2**

### Property 4: Get all content is idempotent
*For any* data store state, calling getAllContent multiple times should return items in the same order with identical content.
**Validates: Requirements 3.4**

### Property 5: Search returns only matching items
*For any* search term and data set, all returned items should contain the search term (case-insensitive), and no items containing the term should be excluded.
**Validates: Requirements 4.1, 4.2**

### Property 6: Case-insensitive search equivalence
*For any* search term, searching with different case variations (uppercase, lowercase, mixed) should return the same set of results.
**Validates: Requirements 4.2**

### Property 7: Get by ID round-trip
*For any* valid content item in the system, retrieving all content, selecting an item's ID, and then requesting by that ID should return the exact same item.
**Validates: Requirements 5.1**

### Property 8: Successful responses have status 200
*For any* successful API operation (random content, get all, valid search, valid ID lookup), the HTTP response status should be 200.
**Validates: Requirements 6.1**

### Property 9: Response format is valid JSON
*For any* API response (success or error), the response body should be parseable as valid JSON and conform to the ApiResponse structure.
**Validates: Requirements 7.1, 7.2**

### Property 10: Content-Type header is always set
*For any* API response, the Content-Type header should be present and set to "application/json".
**Validates: Requirements 7.3**

## Error Handling

The API implements comprehensive error handling:

**Error Response Structure:**
```typescript
interface ErrorResponse {
  success: false;
  error: string;
}
```

**Error Scenarios:**
- **404 Not Found:** Resource doesn't exist (invalid ID, undefined endpoint)
- **400 Bad Request:** Invalid parameters or malformed request
- **405 Method Not Allowed:** Unsupported HTTP method on endpoint
- **500 Internal Server Error:** Unexpected server errors

All errors return JSON responses with descriptive messages to aid debugging.

## Testing Strategy

The API will use a dual testing approach combining unit tests and property-based tests:

### Unit Testing
- **Framework:** Jest
- **Coverage:** Specific examples and edge cases
- Test empty collection scenarios (Requirements 1.3, 2.3, 3.3)
- Test error responses (404, 400, 405, 500) (Requirements 5.2, 5.3, 6.2, 6.3, 6.4, 8.1, 8.2, 8.3)
- Test empty/whitespace search queries (Requirement 4.4)
- Test endpoint routing and HTTP methods
- Test response structure for success and error cases

### Property-Based Testing
- **Framework:** fast-check
- **Configuration:** Minimum 100 iterations per property test
- **Tagging:** Each property test must reference its design document property using the format: `**Feature: chiquito-api, Property {number}: {property_text}**`
- **Coverage:** Universal properties that should hold across all inputs
- Test structural validity of returned content (Property 1)
- Test randomness distribution (Property 2)
- Test content type inclusion (Property 3)
- Test idempotence of getAllContent (Property 4)
- Test search correctness and completeness (Properties 5, 6)
- Test ID lookup round-trip (Property 7)
- Test HTTP status codes for successful operations (Property 8)
- Test JSON response validity (Property 9)
- Test Content-Type header presence (Property 10)

### Integration Testing
- Test complete request/response cycles through Express
- Test middleware chain execution
- Test error handling at HTTP layer

The combination of unit tests (for specific cases) and property tests (for general correctness) ensures comprehensive validation of the API's behavior.
