# Image Update Guide

This file outlines where you can change the placeholder images used in the project. If you want to replace these with your own photography, simply search for the Unsplash URLs in the corresponding files and replace them with your own image URLs (or local imports).

### 1. Hero Banner
- **File:** `/src/app/components/HeroBanner.tsx`
- **Image Type:** Main hero background (Desert/luxury aesthetic)
- **Current URL:** `https://images.unsplash.com/photo-1620064916958-605375619af8...`

### 2. Story Banner
- **File:** `/src/app/components/StoryBanner.tsx`
- **Image Type:** Story section background (Lifestyle/texture)
- **Current URL:** `https://images.unsplash.com/photo-1544816155-12df9643f363...`

### 3. About Page
- **File:** `/src/app/pages/About.tsx`
- **Image Type:** Side image (Craftsmanship/Leather)
- **Current URL:** `https://images.unsplash.com/photo-1628483211662-9bcc692c46dc...`

### 4. Bulk Order Page
- **File:** `/src/app/pages/BulkOrder.tsx`
- **Image Type:** Large background banner image
- **Current URL:** `https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a...`

### 5. Collection Carousels
- **File:** `/src/app/components/CollectionCarousels.tsx`
- **Image Type:** Multiple category thumbnail images (e.g., Casual, Classic, Executive)
- **Current URLs:** Multiple URLs starting with `https://images.unsplash.com/photo-1571829604981...` etc.

### 6. Map Section
- **File:** `/src/app/components/MapSection.tsx`
- **Image Type:** Store location background
- **Current URL:** `https://images.unsplash.com/photo-1718498576061-0ffb3db0a528...`

### 7. Product Data (Home Page Featured & Product Details)
- **Files:** `/src/app/components/FeaturedProducts.tsx` and `/src/app/pages/ProductDetails.tsx`
- **Image Type:** The actual product images (Sandals, Shoes, etc.)
- **Current URLs:** Various Unsplash images embedded directly into the mock product arrays (e.g., `products`, `product` details).

### How to change them:
If you are using external links, simply replace the `https://...` URL inside the `src` attribute or object property with your new link. If you are uploading local images to your project, we recommend uploading them to `/src/imports` and importing them at the top of your React files like this:
```tsx
import myNewHeroImage from '../imports/my-image.jpg';
```
Then use `{myNewHeroImage}` instead of the string URL.