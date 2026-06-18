# Soft Al Safari – Premium E-Commerce Application

## 1. Project Overview
"Soft Al Safari" is a premium, handcrafted men's footwear web application featuring a Saudi Arabian luxury fashion aesthetic. The platform blends desert-inspired elegance with high-end editorial design (akin to Apple and Hermès). It utilizes a "breathing UI" concept with generous whitespace, micro-textures, and slow, fluid "silk" animations.

## 2. Core Features & Concepts
- **Perfect RTL / LTR Support:** Complete bidirectional logic, toggling between English (LTR) and Arabic (RTL) seamlessly.
- **Luxurious "Breathing UI":** Uses Tailwind v4 and framer-motion/motion for fluid transitions, layout changes, and elegant popovers.
- **Dynamic Theming:** Deep espresso and warm sand/cream palettes controlled via CSS variables in `/src/styles/theme.css`.
- **Responsive Design:** Maintains desktop luxury across tablet and mobile endpoints.

## 3. Directory Structure
```
/
├── docs/                 # Documentation directory
│   └── DOCUMENTATION.md  # Project documentation (You are here)
├── src/
│   ├── app/
│   │   ├── components/   # Reusable React components (Navbar, LoginModal, etc.)
│   │   ├── context/      # React Context API (AppContext.tsx) for global state
│   │   ├── pages/        # Route components (Home, BulkOrder, ProductDetails, Checkout)
│   │   ├── App.tsx       # Root component & Providers
│   │   └── routes.tsx    # React Router setup
│   ├── i18n/             # Localization dictionary (en/ar)
│   ├── imports/          # Static assets (SVGs, Images)
│   └── styles/           # CSS Architecture (theme.css, index.css, fonts.css)
```

## 4. Components & Architecture
### Navigation & Globals
- `Navbar.tsx`: Provides the primary header, language switcher, theme toggler, and access to cart/search/login.
- `LoginModal.tsx`: A fluid, Apple/Hermès-inspired OTP login experience utilizing `react-hook-form` and regex validation.
- `Footer.tsx`: The bottom editorial block containing social integration (Facebook, Instagram, Snapchat, TikTok).
- `AppContext.tsx`: Handles global states like `isRtl`, `isDark`, `cart`, `favorites`, `isLoginOpen`, etc.

### Core Pages
- `Home.tsx`: Featuring hero banners, story carousels, featured product sliders.
- `BulkOrder.tsx`: A dedicated multistep form utilizing `react-hook-form` for bulk B2B inquiries and payment simulation.
- `ProductDetails.tsx`: The Product Details Page (PDP) showcasing high-resolution imagery, sizes, add-to-cart logic, and elegant typography.
- `Checkout.tsx`: The final multi-step checkout workflow managing shipping, payment methods (CC, Apple Pay, Bank, COD), and a success state.

### Routing (React Router v7)
- The app uses React Router's Data Mode (`RouterProvider` and `createBrowserRouter`).
- Routes are statically defined in `routes.tsx`.

## 5. UI/UX Guidelines
- **Typography:** Uses `Montserrat` for English text. For Arabic text, `Tajawal` is used for sans-serif (body) and `Amiri` for serif (headings). Strictly uses font faces assigned through the central CSS structure.
- **Colors & System Variables:** Design system tokens define the complete app styling:
  - `background`: Sand/Cream for light mode, deep charcoal/espresso for dark mode.
  - `primary`: Gold/Sand (`--primary`) used for interactive elements and highlights.
  - `muted-foreground`, `border`, `card`, etc., replace all hardcoded hex values to fully support standard LTR/RTL and Dark/Light modes.
- **Animations:**
  - The project utilizes standard `ease-[cubic-bezier(0.25,1,0.5,1)]` for premium, slow-moving silk-like transitions.

## 6. Security Concepts
Even though this is currently a frontend-focused platform, the following security best practices are strictly adhered to:
1. **Input Validation:** All client-side inputs (e.g., in `LoginModal.tsx` and Bulk Order forms) are strictly validated using `react-hook-form` and regex patterns to prevent injection payloads.
2. **State Protection:** Sensitive flows (like OTP validation) rely on strict typing and length-checks before interacting with network mock functions.
3. **Environment Security:** `dependencies` are routinely audited. `react-hook-form` ensures inputs are strictly tracked without exposing underlying uncontrolled payload injections.
4. **Future Backend Integration (Supabase):** 
   - Row Level Security (RLS) will be implemented to secure database queries.
   - Authentication will be migrated from client-side mocked OTP to standard JWT-based secure handshakes.
   - No PII or sensitive info is currently logged or tracked in plaintext.
5. **XSS Protection:** React natively sanitizes values embedded in JSX, mitigating standard Cross-Site Scripting (XSS) attacks.

## 7. Upcoming Roadmap
1. Connecting the OTP and User flows to a backend provider (Supabase).
2. Advanced state management for inventory tracking and realtime carts.