# Design Guidelines: Digital Restaurant Menu Application

## Design Approach
**Reference-Based Approach**: Food delivery/ordering apps (Uber Eats, iFood, DoorDash aesthetic)
- Vibrant, appetite-appealing color palette
- Card-based menu item presentation
- Emphasis on quick interaction and order flow
- Mobile-first, optimized for in-restaurant ordering

## Core Design Elements

### A. Color Palette

**Brand Colors:**
- Primary Purple: 270 60% 50% (main brand color)
- Deep Purple: 270 70% 30% (backgrounds)
- Vibrant Pink: 330 80% 60% (header gradient start)
- Bold Red: 0 70% 55% (header gradient end, price emphasis)

**Functional Colors:**
- Success Green: 142 70% 50% (add to cart, confirm actions)
- Alert Red: 0 70% 55% (remove, prices, badges)
- Neutral White: 0 0% 100% (cards, cart modal)
- Dark Gray: 0 0% 15% (text)
- Light Gray: 0 0% 97% (cart item backgrounds)

**Implementation:**
- Background: Purple gradient (purple-600 to purple-900)
- Header: Pink-to-red gradient with white text
- Action buttons: Green gradients for positive actions
- Price displays: Bold red (#EF4444 equivalent)
- Counter badges: Bright red with white text

### B. Typography

**Font Stack:** System fonts for performance
- Primary: Default sans-serif system font
- Emphasis on bold weights for prices and headings

**Hierarchy:**
- App Title: 3xl (1.875rem), bold, white
- Section Headers: 2xl (1.5rem), bold, white
- Item Names: lg (1.125rem), bold, gray-800
- Item Descriptions: sm (0.875rem), regular, gray-600
- Prices: 2xl (1.5rem), bold, red-500
- Cart Total: 3xl (1.875rem), bold, purple-600

### C. Layout System

**Spacing Primitives:** Tailwind units of 2, 3, 4, 6, 8
- Section spacing: mb-8 between categories
- Card padding: p-4
- Item spacing: gap-2, gap-3, gap-4
- Container padding: px-4, py-6

**Container Strategy:**
- Max width: max-w-4xl for main content
- Full width for header and modals
- Centered layout (mx-auto)

### D. Component Library

**Menu Item Cards:**
- White background (bg-white)
- Rounded corners: rounded-xl
- Shadow: shadow-lg
- Layout: Flexbox with space-between
- Green gradient "Add" button with Plus icon

**Shopping Cart (Floating):**
- Fixed bottom-right position
- Purple gradient circular button (p-4, rounded-full)
- Shopping cart icon (28px)
- Red badge counter (absolute positioned, -top-2, -right-2)
- Hover scale effect (hover:scale-110)

**Cart Modal:**
- Slides up from bottom (items-end)
- White rounded-top panel (rounded-t-3xl)
- Max height: 80vh with scroll
- Item cards: Gray-50 background with quantity controls
- Large green "Send Order" button at bottom

**Table Number Modal:**
- Center overlay with dark backdrop (bg-black bg-opacity-70)
- White rounded card (rounded-2xl)
- Large centered text input for table number
- Two-button layout: Cancel (gray) and Confirm (green)

**Category Sections:**
- Emoji prefix for each category (🍔🍟🥤🍰)
- White text headers on purple background
- Stacked card layout with 3px spacing

**Buttons:**
- Primary Actions: Green gradient (from-green-500 to-green-600)
- Quantity Controls: Colored backgrounds (red-100, green-100) with colored icons
- Remove Item: Gray-200 background with trash icon
- All buttons: Rounded-lg with hover effects

### E. Interactive Elements

**Cart Functionality:**
- Plus/Minus buttons for quantity adjustment
- Trash icon for complete item removal
- Real-time total calculation display
- Item counter badge on floating cart button

**Animations:**
- Hover scale on floating cart button (scale-110)
- Smooth transitions on all interactive elements
- Modal slide-in from bottom for cart
- Modal fade-in for table number input

**Icons (Lucide React):**
- ShoppingCart (floating button)
- Plus (add items, increase quantity)
- Minus (decrease quantity)
- Trash2 (remove item)
- Send (submit order)

### F. WhatsApp Integration Display

**Order Confirmation Flow:**
1. Cart review with total
2. Table number input modal
3. WhatsApp redirect with formatted order
4. Success alert message
5. Cart reset

**Message Format:**
- Clear emoji indicators (🆕🪑⏰📋💰)
- Table number emphasized
- Itemized list with quantities and prices
- Total prominently displayed

## Mobile-First Considerations

- Full-width design optimized for phone screens
- Sticky header at top
- Floating cart button accessible with thumb
- Bottom sheet modal for cart (easy thumb reach)
- Large touch targets (minimum 44px)
- Single column layout throughout
- Generous padding for readability

## Visual Hierarchy

1. **Primary:** Prices (large, bold, red) and Add buttons (green, prominent)
2. **Secondary:** Item names and category headers
3. **Tertiary:** Item descriptions and metadata

## Brand Personality

- **Playful:** Emoji usage, vibrant gradients
- **Trustworthy:** Clear pricing, itemized cart
- **Efficient:** One-tap add to cart, streamlined checkout
- **Modern:** Gradient backgrounds, rounded corners, shadows