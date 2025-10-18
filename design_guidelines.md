# Varnara Events - Design Guidelines

## Design Approach: Reference-Based with Cultural Authenticity

**Primary References**: WeddingWire, The Knot, Zola (for event showcase) + Indian wedding planning sites like WedMeGood, ShaadiSaga for cultural authenticity

**Design Philosophy**: Blend modern web design patterns with traditional Indian aesthetics—warm, welcoming, and culturally rich while maintaining contemporary usability.

---

## Core Design Elements

### A. Color Palette

**Primary Brand Colors:**
- Deep Maroon: `0 88% 24%` (#710909) - Primary brand color, headers, CTAs
- Rich Burgundy: `0 100% 10%` (#340200) - Dark backgrounds, footer
- Crimson: `359 96% 28%` (#8c0303) - Accent borders, hover states

**Accent Colors:**
- Golden Amber: `41 93% 48%` (#e29907) - Highlights, icons, decorative elements
- Bright Gold: `37 91% 54%` (#ef9d26) - CTAs, festive elements, Diwali celebration

**Supporting Colors:**
- Cream: `39 44% 96%` - Background sections, card backgrounds
- Warm White: `38 100% 98%` - Primary background
- Deep Shadow: `0 60% 8%` - Text overlays on images

**Diwali Celebration Palette:**
- Add vibrant oranges, deep reds, and metallic golds for festive banners
- Use gradient overlays: burgundy to gold for celebration sections

### B. Typography

**Font Families:**
- Headings: 'Playfair Display' (serif, elegant, traditional feel)
- Body: 'Inter' (clean, highly readable)
- Accent/Traditional Headers: 'Cinzel' for special sections

**Type Scale:**
- Hero Headlines: text-5xl to text-7xl (font-bold)
- Section Headings: text-3xl to text-4xl (font-semibold)
- Subsections: text-xl to text-2xl (font-medium)
- Body: text-base to text-lg
- Small Print: text-sm

**Traditional Elements:**
- Use decorative dividers with paisley/mandala SVG patterns
- Golden underlines beneath key headings

### C. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm

**Container Strategy:**
- Full-width sections: `w-full` with inner `max-w-7xl mx-auto`
- Content sections: `px-4 md:px-8 lg:px-12`
- Vertical spacing: `py-12 md:py-20 lg:py-24` for major sections

**Grid Patterns:**
- Event cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`
- Service features: `grid-cols-1 md:grid-cols-2 gap-6`
- Gallery: Masonry-style or `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4`

---

## Section-by-Section Design

### Hero Section (Dynamic Slider)
- Full-height slider (85vh) with 4-6 stunning event images
- Overlay: Gradient from `0 60% 8% / 0.6` to transparent
- Centered content: Company tagline in Playfair Display (text-5xl), golden accent line, dual CTAs
- Slide indicators: Golden dots at bottom
- Navigation arrows: Elegant, minimalist with golden hover

### Navigation
- Transparent overlay on hero, solid cream background on scroll
- Logo (elephant motif) on left, navigation links center/right
- Sticky on scroll with subtle shadow
- Mobile: Elegant slide-in menu with traditional border pattern

### About Us
- Two-column layout: Text left, image collage right
- Warm cream background
- Decorative corner flourishes (subtle paisley patterns)
- Pull quote in larger text with golden accent border

### Events Section (Main Gallery)
- Masonry grid showcasing all event types
- Large cards with hover overlay revealing event type
- Each card links to individual event page
- Rich imagery: weddings, corporate, concerts, etc.

### Individual Event Pages
- Hero image specific to event type
- Gallery grid (2-3 columns) with lightbox functionality
- Service highlights specific to that event type
- Related events carousel at bottom

### Services Section
- 3-column grid on desktop
- Icon + Title + Description cards
- Icons in golden amber, subtle shadow on cards
- Hover: Slight scale up, deeper shadow

### What We Offer
- Alternating left-right image-text sections
- Each USP gets dedicated space with supporting image
- Golden accent bullets
- Testimonial quotes integrated within

### Diwali Launch Celebration
- Festive banner at top (dismissable) with diya animations
- Special launch offer section: Golden border, centered, festive background pattern
- Countdown timer to Diwali launch (if before launch)
- Rangoli pattern decorative elements in corners

### Contact Section
- Two-column: Form left, contact info + map right
- Modal overlay for form: Elegant cream card with golden border
- Validation states: Subtle red for errors, golden for focus
- Traditional decorative frame around modal

### Footer
- Rich burgundy background with golden text
- Three columns: Quick links, Services, Contact info
- Social media icons in golden
- Newsletter signup with traditional border treatment
- Copyright with small elephant motif icon

---

## Component Library

### Buttons
- Primary: Deep maroon background, cream text, golden border on hover
- Secondary: Outline golden, maroon text, fill on hover
- On images: Blurred background (`backdrop-blur-md`), outline golden, no hover interactions

### Cards
- Subtle shadow: `shadow-md hover:shadow-xl`
- Rounded corners: `rounded-lg`
- Warm cream background with golden accent borders

### Icons
- Use Font Awesome via CDN for standard icons
- Custom traditional icons: Use placeholder comments
- Color: Golden amber for primary actions

### Forms
- Input fields: Cream background, golden border on focus
- Validation: Inline messages, color-coded
- Submit button: Primary button style

### Chatbot Widget
- Fixed bottom-left: `fixed bottom-6 left-6 z-50`
- Circular button with traditional pattern background
- Golden pulsing animation to draw attention
- Chat window: Cream card with maroon header

### Quick Contact Icons
- WhatsApp, Phone, Email stacked vertically
- Fixed right side: `fixed right-6 bottom-24 z-40`
- Golden circular buttons with icon in maroon
- Tooltip on hover with service name

---

## Images

**Critical Image Placements:**

1. **Hero Slider** (4-6 images):
   - Stunning event photography: weddings, corporate galas, concerts
   - High-resolution, vibrant, showcasing Varnara's work
   - Diverse event types, traditional Indian settings

2. **About Us**: Team/office image or event planning scene

3. **Events Gallery**: 12-20 images across different event types

4. **Individual Event Pages**: 8-12 images per event type

5. **Services Section**: Iconography (not photos) for each service

6. **What We Offer**: 3-4 supporting images for USPs

7. **Diwali Celebration**: Festive decorative graphics (diyas, rangoli)

**Image Treatment:**
- Aspect ratio consistency: 16:9 for hero, 4:3 for cards
- Subtle golden overlay on hover
- Lazy loading for performance

---

## Animations

**Minimal & Purposeful:**
- Hero slider: Smooth crossfade (3s per slide)
- Scroll reveals: Subtle fade-up on section entry
- Hover states: Gentle scale (1.02-1.05), shadow depth changes
- Chatbot pulse: Soft golden glow animation
- Diwali elements: Gentle twinkling diyas (CSS animation)

**NO:**
- Excessive parallax
- Distracting particles
- Auto-playing videos

---

## Accessibility & Responsiveness

- High contrast maintained throughout (WCAG AA)
- Mobile-first approach: All sections stack beautifully
- Touch-friendly: Minimum 44px tap targets
- Keyboard navigation for all interactive elements
- Alt text for all images
- Form labels and ARIA attributes

---

**Overall Aesthetic**: Luxurious yet approachable, traditional yet contemporary, warm and inviting with meticulous attention to cultural authenticity and modern web standards.