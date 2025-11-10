# Look Matters - E-commerce Website

Modern, high-performance storefront for men's grooming products built with Next.js and Tailwind CSS.

> Repository name: `look-matters` (GitHub repositories cannot contain spaces)

## Project Overview
"Look Matters" is a modern minimalistic e-commerce website for hair growth and face care products designed specifically for men.

## Technical Architecture

### Frontend Stack
- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Animations**: Framer Motion for micro-interactions
- **State Management**: Zustand
- **Icons**: Lucide React

## Screenshots

Place your screenshots under `docs/screenshots/` and reference them here:

```md
![Homepage](docs/screenshots/home.png)
![Products](docs/screenshots/products.png)
![Cart](docs/screenshots/cart.png)
```

### Key Features
- ✅ Animated splash screen on website load
- ✅ User authentication (signup/signin/logout)
- ✅ Product catalog with categories
- ✅ Shopping cart with authentication requirement
- ✅ Multi-step checkout with dummy Stripe integration
- ✅ Responsive design
- ✅ Micro-animations throughout

### Authentication Flow
- Users can browse products as guests
- Authentication required when adding items to cart
- JWT token-based authentication (mock implementation)
- Session persistence

### Payment System
- Demo Stripe payment form
- Two-step checkout: shipping → payment
- Order confirmation with tracking number
- No real payment processing

## Image Prompts for Products

The following prompts are included for generating product images:

### Hair Growth Products
1. **Hair Growth Serum**: "Professional men's hair growth serum bottle on marble surface, minimalist aesthetic, soft lighting, luxury product photography"

2. **Biotin Supplements**: "Men's biotin supplement bottle with clean packaging, wellness photography, white background"

3. **Thickening Shampoo**: "Hair thickening shampoo bottle with water droplets, luxury product photography, dark background"

### Face Care Products
1. **Face Moisturizer**: "Men's face moisturizer jar on dark background, minimalist skincare product, elegant packaging"

2. **Charcoal Face Mask**: "Charcoal face mask tube with clean packaging, masculine grooming product, minimalist design"

3. **Vitamin C Serum**: "Vitamin C serum bottle with luxury packaging, men's skincare photography, clean white background"

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── AuthModal.tsx      # Authentication modal
│   ├── Cart.tsx           # Shopping cart
│   ├── CheckoutModal.tsx  # Payment flow
│   ├── Features.tsx       # Feature highlights
│   ├── Footer.tsx         # Footer component
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── Products.tsx       # Product catalog
│   └── SplashScreen.tsx   # Website intro
├── lib/
│   └── utils.ts           # Utility functions
├── store/
│   └── store.ts           # Zustand store
└── types/
    └── (TypeScript types are defined in store.ts)
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage Instructions

### Browsing Products
- Users can browse all products without authentication
- Filter products by category (Hair, Face, All)

### Shopping Process
1. Click "ADD TO CART" on any product
2. Sign up or sign in when prompted
3. Review cart items
4. Proceed to checkout
5. Fill in shipping details
6. Complete dummy payment (use card: 4242 4242 4242 4242)
7. Receive order confirmation

### Authentication
- Sign up with email and password
- Sign in with existing credentials
- Automatic logout on browser close
- Persistent session while browser is open

## Design Principles

### Minimalistic Aesthetic
- Black and white color scheme
- Clean typography with generous spacing
- Subtle animations and transitions
- Focus on product presentation

### User Experience
- Smooth micro-interactions
- Loading states and transitions
- Mobile-responsive design
- Intuitive navigation

### Technical Implementation
- Component-based architecture
- Type-safe with TypeScript
- Optimized for performance
- SEO-friendly with Next.js

## Future Enhancements

- Real backend integration with Express.js and MongoDB
- Real Stripe payment processing
- Product search functionality
- User order history
- Product reviews and ratings
- Email notifications
- Admin dashboard for product management
