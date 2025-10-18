# Sabor & Cia - Digital Restaurant Menu Application

## Overview

"Sabor & Cia" is a complete digital restaurant menu application built for in-restaurant ordering. Customers can browse a categorized menu on their mobile devices, add items to a shopping cart, manage quantities, and submit orders via WhatsApp with their table number. The application features a vibrant purple/pink gradient design inspired by modern food delivery apps (Uber Eats, DoorDash) with smooth animations and intuitive interactions.

Built with React + TypeScript + Tailwind CSS + Express.js, this application demonstrates modern web development best practices with a mobile-first responsive design.

## Recent Changes (October 2025)

**Latest Update - Critical Design Compliance Fixes:**
- **Emoji Removal**: Removed ALL emojis from the entire application per universal design guidelines
  - Replaced category emojis with Lucide React icons (Beef, Pizza, Coffee, IceCream)
  - Replaced header emoji with plain text "Sabor & Cia"
  - Replaced cart modal emoji with ShoppingCart icon
  - Replaced table number modal emoji with Utensils icon
  - Removed all emojis from WhatsApp message format (replaced with plain text formatting)
  
- **Button Styling Fixes**: Fixed all Button components to use proper Shadcn size/variant system
  - Removed custom height overrides (h-8, py-6, etc.)
  - Changed to proper size variants (size="sm", size="lg", size="icon")
  - Maintained gradient styling with proper border colors for visual consistency
  - All buttons now use the sanctioned elevation interaction system

- **Testing**: Complete e2e test passed successfully verifying all functionality and design compliance

## User Preferences

- Preferred communication style: Simple, everyday language
- Design philosophy: NO emojis anywhere in the application (critical requirement)
- Use Lucide React icons for all visual indicators instead of emojis

## Project Goal

Build a production-ready digital restaurant menu application with:
- ✅ Categorized menu display (Lanches, Porções, Bebidas, Sobremesas)
- ✅ Shopping cart with quantity management
- ✅ WhatsApp ordering integration (phone: 5519994595570)
- ✅ Table number collection before order submission
- ✅ Vibrant gradient purple/pink theme with green action buttons
- ✅ Mobile-first responsive design
- ✅ Lucide icons throughout (NO emojis)
- ✅ Beautiful loading states and animations

## System Architecture

### Frontend Architecture

**Framework & Build Tool:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server with hot module replacement
- Wouter for lightweight client-side routing

**UI Component System:**
- shadcn/ui components for consistent, accessible UI patterns
- Radix UI primitives for unstyled component foundations
- Tailwind CSS for utility-first styling with custom design tokens
- Lucide React for all iconography (Beef, Pizza, Coffee, IceCream, ShoppingCart, Utensils, Plus, Minus, Trash2, Send, X)

**State Management:**
- React Query (@tanstack/react-query) for server state and API data fetching
- Local React state (useState) for cart management and UI state
- No global state management needed for this application

**Styling Approach:**
- Mobile-first responsive design optimized for smartphones
- Purple/pink gradient theme (bg-gradient-to-br from-purple-600 to-purple-900)
- Pink/red gradient header (bg-gradient-to-r from-pink-500 to-red-500)
- Green gradient action buttons (from-green-500 to-green-600)
- Red price text for emphasis
- Proper Button sizing using Shadcn variants (no custom height overrides)
- Elevation interactions using built-in Button hover/active states

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- RESTful API design with JSON responses
- In-memory storage (MemStorage) for menu data

**API Endpoints:**
- `GET /api/menu` - Fetch all menu items (15 items across 4 categories)
- `GET /api/menu/:category` - Fetch items by specific category
- Simple, thin routes that delegate to storage layer

**Development Setup:**
- Vite middleware integration for seamless dev experience
- Hot module replacement for instant feedback
- Single port for both frontend and backend (port 5000)

### Data Storage

**Current Implementation:**
- In-memory storage (MemStorage class) - no persistent database
- Menu data includes 15 items across 4 categories:
  - **Lanches**: X-Burger Clássico, X-Bacon, X-Tudo
  - **Porções**: Batata Frita, Porção de Frango, Porção de Carne
  - **Bebidas**: Coca-Cola, Guaraná, Suco Natural
  - **Sobremesas**: Sorvete, Brownie, Pudim

**Data Models (shared/schema.ts):**
```typescript
MenuItem {
  id: number
  nome: string
  descricao: string
  preco: number
  categoria: 'lanches' | 'porcoes' | 'bebidas' | 'sobremesas'
}

CartItem extends MenuItem {
  quantidade: number
}
```

### Component Structure

**Page Components:**
- `menu.tsx` - Main menu page with complete cart state management and WhatsApp integration

**Feature Components:**
- `CategorySection.tsx` - Category display with Lucide icons (Beef, Pizza, Coffee, IceCream)
- `MenuItemCard.tsx` - Menu item cards with green gradient "Adicionar" buttons
- `CartModal.tsx` - Slide-up cart modal with ShoppingCart icon, quantity controls, and total calculation
- `TableNumberModal.tsx` - Centered modal with Utensils icon for table number input
- `FloatingCartButton.tsx` - Purple gradient floating button with red badge counter

**Design Patterns:**
- Container/presentational separation
- Props-based communication
- Test-friendly with comprehensive data-testid attributes
- Consistent event handler naming conventions

### WhatsApp Integration

**Order Submission Flow:**
1. User fills cart with items
2. Clicks "Enviar Pedido para Cozinha"
3. Table number modal appears
4. User enters table number
5. WhatsApp opens with pre-filled message to 5519994595570
6. Message format (NO emojis):
   ```
   *NOVO PEDIDO*
   
   *MESA: [number]*
   Data/Hora: [timestamp]
   
   *ITENS:*
   [quantity]x [item name] - R$ [price]
   ...
   
   ----------------------------
   *TOTAL: R$ [total]*
   ```

### Type Safety

**Shared Types:**
- `shared/schema.ts` - Type definitions shared between client and server
- Drizzle-generated types for database operations (configured but not active)
- Zod schemas for runtime validation

**Path Aliases:**
- `@/` - Client source directory
- `@shared/` - Shared types and schemas
- `@assets/` - Attached assets directory

### Build & Deployment

**Scripts:**
- `npm run dev` - Development mode (runs both frontend and backend on port 5000)
- `npm run build` - Production build
- `npm start` - Production server

**Workflow:**
- "Start application" workflow runs `npm run dev` automatically
- Hot module replacement enabled for instant updates

## External Dependencies

### UI & Icons
- **shadcn/ui** - Pre-built accessible components
- **Radix UI** - Unstyled UI primitives
- **Lucide React** - Icon library (ONLY icon source, no emojis)
- **Tailwind CSS** - Utility-first CSS framework

### Data & State
- **@tanstack/react-query** - Server state management
- **zod** - Schema validation
- **drizzle-zod** - Zod schema generation

### Development
- **Vite** - Build tool and dev server
- **tsx** - TypeScript execution
- **wouter** - Lightweight routing

## Key Features

1. **Menu Display**
   - 4 categories with distinct Lucide icons
   - Beautiful card-based layout
   - Price display in red
   - Green gradient "Adicionar" buttons

2. **Shopping Cart**
   - Floating purple gradient button with badge counter
   - Slide-up modal with smooth animations
   - Quantity controls (+, -, remove)
   - Real-time total calculation
   - Empty state messaging

3. **Order Submission**
   - Table number validation
   - WhatsApp integration with formatted messages
   - Toast notifications for user feedback
   - Cart clears after successful submission

4. **Visual Polish**
   - Loading states with skeleton screens
   - Smooth transitions and animations
   - Responsive mobile-first design
   - Consistent spacing and typography
   - NO emojis (Lucide icons only)

## Testing

**E2E Test Coverage:**
- Menu loading and category display
- Add to cart functionality
- Cart badge updates
- Quantity increase/decrease
- Total price calculations
- Table number modal flow
- WhatsApp message generation
- Emoji-free verification
- Button sizing compliance

## Important Notes

**Design Compliance:**
- NEVER use emojis anywhere in the UI or messages
- ALWAYS use Lucide React icons for visual indicators
- ALWAYS use proper Shadcn Button size variants (sm, lg, icon)
- NEVER override Button heights or hover states manually
- Maintain gradient styling with proper border colors

**WhatsApp Integration:**
- Phone number: 5519994595570 (hardcoded)
- Message format uses plain text formatting (no emojis)
- Opens in new window/tab
- Works on both mobile and desktop browsers

**Data Management:**
- In-memory storage means data resets on server restart
- No user authentication required
- Each table session is independent
