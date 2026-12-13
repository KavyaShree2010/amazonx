# API Integration

## Overview

The frontend communicates with the Spring Boot backend using REST APIs through a centralized API utility.

## API Configuration

**Base URL**: `http://localhost:8080/api`

Configured via environment variable: `NEXT_PUBLIC_API_URL`

---

## API Utility

Located at: `src/lib/api.ts`

Provides methods for:
- Product operations
- Order management
- Review submissions

---

## Current Implementation Status

✅ **Mock Data**: Using local mock data for development  
⏳ **Backend Integration**: Ready for backend connection  
📝 **API Methods**: Defined and ready to use

---

## Mock Data

Located at: `src/lib/mockData.ts`

Includes:
- 8 sample products across multiple categories
- Sample reviews
- Product categories

---

## API Endpoints (Backend)

### Products
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product details

### Orders
- `POST /api/orders` - Create new order

### Reviews
- `GET /api/reviews?productId={id}` - Get product reviews
- `POST /api/reviews` - Submit a review

---

## State Management

### Cart Context
- Add to cart
- Remove from cart
- Update quantity
- Calculate totals
- Persist to localStorage

### User Context
- Login/Signup
- User session management
- Authentication state
- Persist to localStorage

---

## Implementation Complete

The frontend is fully implemented with:
- All pages functional
- Mock data integration
- State management ready
- API structure prepared for backend connection

When backend is available, simply update the API methods in `src/lib/api.ts` to call the real endpoints.


## Product APIs

GET /products  
GET /products/{id}

---

## Cart APIs

POST /cart/add  
DELETE /cart/remove  
GET /cart

---

## Order APIs

POST /orders  
GET /orders/user

---

## Review APIs

POST /reviews  
GET /reviews/product/{productId}

---

## Auth APIs

POST /auth/login  
POST /auth/register