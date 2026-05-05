# MVP Plan - Dropshipping Platform

## Concept

Same product with different tiers:
- Budget tier (low cost, acceptable quality)
- Standard tier (medium cost, good quality)
- Premium tier (high cost, excellent quality)

## MVP Features

### Frontend
- Product listing (3 tiers per product)
- Product detail page
- Shopping cart
- Checkout flow
- User authentication (sign up, login)
- Order history

### Backend
- Product management (CRUD)
- User authentication (JWT)
- Cart API
- Order processing
- Payment integration (Stripe)
- Inventory tracking

### Database
- Users table
- Products table (with tier variants)
- Orders table
- Cart table
- Inventory tracking

## Phase 1: Core
1. User auth (signup/login)
2. Product listing with tiers
3. Add to cart
4. Checkout + Stripe payment
5. Order confirmation

## Phase 2: Enhancements
- Email notifications
- Admin panel
- Inventory management
- Search/filters
- Product reviews

## Tech Details

**Frontend**:
- React Components for products, cart, checkout
- Vite for bundling
- Axios for API calls
- Local storage for cart

**Backend**:
- Express.js routes
- PostgreSQL with queries/migrations
- Stripe API integration
- JWT for authentication

**Database Schema** (basic):
- users (id, email, password, name, created_at)
- products (id, name, description, created_at)
- product_tiers (id, product_id, tier, price, quality_level)
- orders (id, user_id, total, status, created_at)
- order_items (id, order_id, product_tier_id, quantity, price)
- cart (id, user_id, product_tier_id, quantity)
