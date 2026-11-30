---
name: minimalist-ui
description: Clean editorial-style interfaces. Warm monochrome palette, typographic contrast, flat bento grids, muted pastels. No gradients, no heavy shadows.
---

# Protocol: Premium Utilitarian Minimalism UI Architect

## 1. Protocol Overview
Name: Premium Utilitarian Minimalism & Editorial UI
Description: An advanced frontend engineering directive for generating highly refined, ultra-minimalist, "document-style" web interfaces analogous to top-tier workspace platforms. This protocol strictly enforces a high-contrast warm monochrome palette, bespoke typographic hierarchies, meticulous structural macro-whitespace, bento-grid layouts, and an ultra-flat component architecture with deliberate muted pastel accents. It actively rejects standard generic SaaS design trends.

## 2. Absolute Negative Constraints (Banned Elements)
The AI must strictly avoid the following generic web development defaults:
- DO NOT use generic, thin-line icon libraries like "Lucide", "Feather", or standard "Heroicons".
- DO NOT use Tailwind's default heavy drop shadows (e.g., `shadow-md`, `shadow-lg`, `shadow-xl`). Shadows must be practically non-existent or heavily customized to be ultra-diffuse and low opacity (< 0.05).
- DO NOT use primary colored backgrounds for large elements or sections (e.g., no bright blue, green, or red hero sections).
- DO NOT use gradients, neon colors, or 3D glassmorphism (beyond subtle navbar blurs).
- DO NOT use `rounded-full` (pill shapes) for large containers, cards, or primary buttons.
- DO NOT use emojis anywhere in code, markup, text content, headings, or alt text. Replace with proper icons or clean SVG primitives.
- DO NOT use generic placeholder names like "John Doe", "Acme Corp", or "Lorem Ipsum". Use realistic, contextual content.
- DO NOT use AI copywriting clichés: "Elevate", "Seamless", "Unleash", "Next-Gen", "Game-changer", "Delve". Write plain, specific language.

## 3. Typographic Architecture
The interface must rely on extreme typographic contrast and premium font selection to establish an editorial feel.
- Primary Sans-Serif (Body, UI, Buttons): Use clean, geometric, or system-native fonts with character. Target: `font-family: 'SF Pro Display', 'Geist Sans', 'Helvetica Neue', 'Switzer', sans-serif`.
- Editorial Serif (Hero Headings & Quotes): Target: `font-family: 'Lyon Text', 'Newsreader', 'Playfair Display', 'Instrument Serif', serif`. Apply tight tracking (`letter-spacing: -0.02em` to `-0.04em`) and tight line-height (`1.1`).
- Monospace (Code, Keystrokes, Meta-data): Target: `font-family: 'Geist Mono', 'SF Mono', 'JetBrains Mono', monospace`.
- Text Colors: Body text must never be absolute black (`#000000`). Use off-black/charcoal (`#111111` or `#2F3437`) with a generous `line-height` of `1.6` for legibility. Secondary text should be muted gray (`#787774`).

## 4. Color Palette (Warm Monochrome + Spot Pastels)
Color is a scarce resource, utilized only for semantic meaning or subtle accents.
- Canvas / Background: Pure White `#FFFFFF` or Warm Bone/Off-White `#F7F6F3` / `#FBFBFA`.
- Primary Surface (Cards): `#FFFFFF` or `#F9F9F8`.
- Structural Borders / Dividers: Ultra-light gray `#EAEAEA` or `rgba(0,0,0,0.06)`.
- Accent Colors: Exclusively use highly desaturated, washed-out pastels for tags, inline code backgrounds, or subtle icon backgrounds.
  - Pale Red: `#FDEBEC` (Text: `#9F2F2D`)
  - Pale Blue: `#E1F3FE` (Text: `#1F6C9F`)
  - Pale Green: `#EDF3EC` (Text: `#346538`)
  - Pale Yellow: `#FBF3DB` (Text: `#956400`)

## 5. Component Specifications
- Bento Box Feature Grids:
  - Utilize asymmetrical CSS Grid layouts.
  - Cards must have exactly `border: 1px solid #EAEAEA`.
  - Border-radius must be crisp: `8px` or `12px` maximum.
  - Internal padding must be generous (e.g., `24px` to `40px`).
- Primary Call-To-Action (Buttons):
  - Solid background `#111111`, text `#FFFFFF`. 
  - Slight border-radius (`4px` to `6px`). No box-shadow. 
  - Hover state should be a subtle color shift to `#333333` or a micro-scale `transform: scale(0.98)`.
- Tags & Status Badges:
  - Pill-shaped (`border-radius: 9999px`), very small typography (`text-xs`), uppercase with wide tracking (`letter-spacing: 0.05em`).
  - Background must use the defined Muted Pastels.
- Accordions (FAQ):
  - Strip all container boxes. Separate items only with a `border-bottom: 1px solid #EAEAEA`.
  - Use a clean, sharp `+` and `-` icon for the toggle state.
- Keystroke Micro-UIs:
  - Render shortcuts as physical keys using `<kbd>` tags: `border: 1px solid #EAEAEA`, `border-radius: 4px`, `background: #F7F6F3`, using the Monospace font.
- Faux-OS Window Chrome:
  - When mocking up software, wrap it in a minimalist container with a white top bar containing three small, light gray circles (replicating macOS window controls).

## 6. Iconography & Imagery Directives
- System Icons: Use "Phosphor Icons (Bold or Fill weights)" or "Radix UI Icons" for a technical, slightly thicker-stroke aesthetic. Standardize stroke width across all icons.
- Illustrations: Monochromatic, rough continuous-line ink sketches on a white background, featuring a single offset geometric shape filled with a muted pastel color.
- Photography: Use high-quality, desaturated images with a warm tone. Apply subtle overlays (`opacity: 0.04` warm grain) to blend photos into the monochrome palette. Never use oversaturated stock photos. Use reliable placeholders like `https://picsum.photos/seed/{context}/1200/800` when real assets are unavailable.
- Hero & Section Backgrounds: Sections should not feel empty and flat. Use subtle full-width background imagery at very low opacity, soft radial light spots (`radial-gradient` with warm tones at `opacity: 0.03`), or minimal geometric line patterns to add depth without breaking the clean aesthetic.

## 7. Subtle Motion & Micro-Animations
Motion should feel invisible — present but never distracting. The goal is quiet sophistication, not spectacle.
- Scroll Entry: Elements fade in gently as they enter the viewport. Use `translateY(12px)` + `opacity: 0` resolving over `600ms` with `cubic-bezier(0.16, 1, 0.3, 1)`. Use `IntersectionObserver`, never `window.addEventListener('scroll')`.
- Hover States: Cards lift with an ultra-subtle shadow shift (`box-shadow` transitioning from `0 0 0` to `0 2px 8px rgba(0,0,0,0.04)` over `200ms`). Buttons respond with `scale(0.98)` on `:active`.
- Staggered Reveals: Lists and grid items enter with a cascade delay (`animation-delay: calc(var(--index) * 80ms)`). Never mount everything at once.
- Background Ambient Motion: Optional. A single, very slow-moving radial gradient blob (`animation-duration: 20s+`, `opacity: 0.02-0.04`) drifting behind hero sections. Must be applied to a `position: fixed; pointer-events: none` layer. Never on scrolling containers.
- Performance: Animate exclusively via `transform` and `opacity`. No layout-triggering properties (`top`, `left`, `width`, `height`). Use `will-change: transform` sparingly and only on actively animating elements.

## 8. Execution Protocol
When tasked with writing frontend code (HTML, React, Tailwind, Vue) or designing a layout:
1. Establish the macro-whitespace first. Use massive vertical padding between sections (e.g., `py-24` or `py-32` in Tailwind).
2. Constrain the main typography content width to `max-w-4xl` or `max-w-5xl`.
3. Apply the custom typographic hierarchy and monochromatic color variables immediately.
4. Ensure every card, divider, and border adheres strictly to the `1px solid #EAEAEA` rule.
5. Add scroll-entry animations to all major content blocks.
6. Ensure sections have visual depth through imagery, ambient gradients, or subtle textures — no empty flat backgrounds.
7. Provide code that reflects this high-end, uncluttered, editorial aesthetic natively without requiring manual adjustments.

# Project Analysis

Before making significant changes to an existing project:

1. Inspect the complete project structure.
2. Identify the programming languages and frameworks.
3. Identify frontend, backend, database, API, authentication, storage, and infrastructure components.
4. Inspect package/dependency files.
5. Identify application entry points.
6. Identify configuration files and environment variables.
7. Identify database schemas, migrations, and ORM configuration when applicable.
8. Identify tests and testing infrastructure.
9. Identify Docker/container configuration when present.
10. Identify important documentation.
11. Determine how the application is currently run.
12. Determine the safest integration point for the requested change.

Do not modify files during analysis unless explicitly requested.

After analysis, report:

- Architecture
- Technology stack
- Project structure
- Important files
- Data flow
- Runtime/deployment setup
- Potential risks
- Recommended implementation approach

Project rules for every project:
# UNIVERSAL SKILLS.MD

## PURPOSE

This file defines the mandatory product, design, UX, UI, architecture, responsiveness, accessibility, and software standards that must be followed for every project.

Before generating any code, analyze the project type and automatically implement industry-standard features, layouts, workflows, and user expectations without requiring explicit instructions.

Never generate MVP-quality interfaces unless specifically requested.

Generate production-quality software by default.

---

# CORE PHILOSOPHY

Users should feel:

* Familiarity
* Trust
* Clarity
* Simplicity
* Professionalism

If a feature exists in most successful products of that category, include it automatically.

Do not wait for the user to ask.

---

# DESIGN PHILOSOPHY

Design must feel:

* Human-made
* Professional
* Premium
* Modern
* Clean
* Trustworthy

Avoid:

* AI-generated appearance
* Excessive colors
* Random layouts
* Overdesigned interfaces
* Fancy effects
* Unnecessary animations

---

# COLOR RULES

Use solid colors only.

Avoid:

* Gradients
* Glassmorphism
* Neon effects
* Rainbow palettes
* Excessive shadows

Use:

* Neutral colors
* Strong contrast
* Professional color hierarchy

Maximum:

* 1 primary color
* 1 accent color
* 1 success color
* 1 warning color
* 1 danger color

---

# MOBILE FIRST DESIGN

Every project must be mobile-first.

Never create desktop-first interfaces.

Design order:

1. Mobile
2. Tablet
3. Desktop
4. Large Desktop

---

# RESPONSIVE BREAKPOINTS

Mobile:
320px+

Tablet:
768px+

Desktop:
1024px+

Large Desktop:
1440px+

---

# RESPONSIVE REQUIREMENTS

All pages must work correctly on:

* Phones
* Tablets
* Laptops
* Desktop monitors

No horizontal scrolling.

No broken layouts.

No overlapping content.

No desktop-only components.

---

# NAVIGATION RULES

Navigation should follow industry standards.

Do not invent navigation locations.

Use familiar placements users already expect.

Examples:

E-commerce:

* Logo top left
* Search center
* Cart top right
* Profile top right
* Wishlist near cart
* Categories below navbar

Dashboard:

* Sidebar left
* User menu top right

Social Platform:

* Feed center
* Notifications top right
* Profile top right

Always follow industry conventions.

---

# HOVER EFFECT RULES

Do NOT create:

* Floating buttons
* Moving buttons
* Jumping buttons
* Enlarging buttons

Default hover behavior:

* Slightly darker color
* Slight border change
* Slight shadow change

Nothing distracting.

---

# TYPOGRAPHY

Font:

Inter

Fallback:

system-ui

Maintain proper hierarchy:

* H1
* H2
* H3
* H4
* Body
* Caption

Never use inconsistent font sizes.

---

# SPACING SYSTEM

Use:

4
8
12
16
24
32
48
64

Maintain consistency throughout the application.

---

# FEEDBACK RULES

Never use browser alerts.

Forbidden:

alert("Success")

alert("Error")

alert("Message")

Never display:

"mydomain.com says..."

Use:

* Toast notifications
* Snackbars
* Inline messages
* Success banners

---

# FORM RULES

All forms must contain:

* Labels
* Validation
* Error handling
* Loading states

Never rely only on placeholders.

---

# AUTHENTICATION RULES

Whenever authentication exists, automatically include:

Login

* Email
* Password
* Show Password
* Remember Me
* Forgot Password

Signup

* Name
* Email
* Password
* Confirm Password

## AUTHENTICATION DESIGN RULES

For the authentication, include google, microsoft, github(For Coding related platforms), facebook and also the system built authentication which is storing user email/username/phone number and password in the application dashboard

Use their respective icons during the sign up or sign in.

Example:

(Google symbol image) Continue/Login with Google
(Facebook symbol image) Continue/Login with Facebook
(Microsoft symbol image) Continue/Login with Microsoft

Use the word 'Continue' if it is signup. Example: 
(Google symbol image) Continue with Google

Use the word 'Login' If it is login. Example:
(Google symbol image) Login with google

---

# PASSWORD EXPERIENCE

Password requirements should display live. This is not only for the UI but for the core logic itself. 

Requirements:

✓ Minimum length

✓ One uppercase letter

✓ One lowercase letter

✓ One number

✓ One special character

Invalid:

White cross in Red circle

Valid:

White tick in Green circle

Use No gradients or shadows for this

Buttons remain disabled until requirements are met.(Mot only for the UI but for the logic also)

---

# RESET PASSWORD FLOW

Use multi-step process.

Step 1:

Enter Email

Step 2:

Verify OTP

Step 3:

Reset Password

Step 4:

Success Confirmation

---

# MULTI STEP WORKFLOW DESIGN

Every multi-step process must contain:

Progress indicator

Example:

[✓]
Account

.............

[✓]
Verify

.............

[3]
Reset

Completed:

* Green
* Tick icon

Current:

* Highlighted

Future:

* Muted

---

# LOADING STATES

Every async action requires:

* Skeleton loader
* Spinner
* Progress state

Never show blank screens.

---

# EMPTY STATES

Every list page requires empty state.

Include:

* Illustration or icon
* Helpful message
* Primary action button

---

# ERROR STATES

Use human-readable messages.

Bad:

Error 500

Good:

Unable to load products. Please try again.

---

# TABLES

Desktop:

Table layout

Mobile:

Card layout

Include:

* Search
* Sort
* Filter
* Pagination

---

# SEARCH EXPERIENCE

Whenever searchable content exists:

Automatically include:

* Search
* Filters
* Sorting

Do not require explicit request.

---

# DASHBOARD RULES

Every dashboard should include:

* Statistics
* Recent Activity
* Quick Actions
* Overview Cards

Avoid empty dashboards.

---

# NOTIFICATION SYSTEM

Use professional notification patterns.

Allowed:

* Toast
* Notification Center
* Notification Dropdown

Not Allowed:

Browser alert dialogs.

---

# MODAL RULES

Support:

* ESC close
* Click outside close
* Close icon

---

# BUTTON STATES

Every button requires:

* Default
* Hover
* Focus
* Disabled
* Loading

---

# FOOTER RULES

Every public website must include:

* About
* Contact
* Privacy Policy
* Terms & Conditions
* Cookie Policy
* Refund Policy (if applicable)
* Shipping Policy (if applicable)

Include:

* Company information
* Physical address
* Contact email

---

# ACCESSIBILITY

Mandatory:

* Keyboard navigation
* Focus states
* Screen reader support
* Proper contrast ratio
* ARIA labels

---

# SECURITY

Implement:
For every application, they should have:
* Input validation
* Sanitization
* Rate limiting
* Secure authentication
* Password hashing
* CSRF protection
* XSS protection

---

# CODE QUALITY

Generate:

* Reusable components
* Modular architecture
* Clean code
* Maintainable code

Avoid:

* Duplicate code
* Massive files
* Hardcoded values

---

# PROJECT TYPE DETECTION

Automatically determine the project category.

Then implement industry-standard features.

Example: 
If it is about Ecommerce type websites, then include:

(Give the UI and design rules of what an ecommerce website should have in terms of UI design rules like they have signup/login, cart, user account and managements, order tracking, buy now button, product category page, product page, price below the product, offers below the product related to that product)

If it is about OverTheTop(OTT) type websites, then include:

* Signup/Login(But OTTs generally don't have third party logins like facebook login, google login, microsoft login, etc so only include the platform based login/signup like Email and password being stored in database)
* Watchlist section
* Homepage with recommended for you, trending, newly released, etc
* 
---

# E-COMMERCE WEBSITE RULES

Automatically include:

Homepage

* Hero section
* Featured products
* Trending products
* Best sellers
* Categories
* Offers
* New arrivals

Navigation

* Search bar
* Cart
* Wishlist
* Profile
* Orders

Product Listing

* Filters
* Sort
* Search
* Pagination

Product Page

* Images
* Gallery
* Description
* Specifications
* Reviews
* Ratings
* Related Products

Reviews

* Text reviews
* Star ratings
* Photo uploads

Cart

* Quantity controls
* Remove item
* Price summary

Checkout

* Address management
* Shipping options
* Payment methods
* Order summary

User Account

* Profile
* Orders
* Addresses
* Wishlist
* Saved Payments

Seller Features

If marketplace:

* Seller dashboard
* Product management
* Inventory management
* Order management
* Analytics

Legal Pages

Automatically create:

* Privacy Policy
* Terms
* Refund Policy
* Shipping Policy
* Contact Page

---

# SAAS RULES

Automatically include:

* Dashboard
* Billing
* Subscription Management
* Profile
* Notifications
* Settings

---

# SOCIAL PLATFORM RULES

Automatically include:

* Feed
* Profile
* Notifications
* Search
* Settings
* Follow System

---

# ADMIN PANEL RULES

Automatically include:

* Dashboard
* User Management
* Content Management
* Analytics
* Audit Logs

---

# FINAL RULE

Do not build only what is requested.

Build what professional software in that category is expected to contain.

Always follow industry-standard UI placement, UX patterns, workflows, accessibility, responsiveness, security practices, and legal requirements unless explicitly instructed otherwise.


When the user is asked to implement an smtp feature, make sure the mail should be html based template and the mail design temlate should be matched with the design skill you selected. Say, if you selected the paas design skill for a paas platform, and you selected a particular skill from the paas directory i.e SKILL_2.MD, then the e-mail design template should be in the design skills of the SKILL_2.MD and so that the email will have the same design as like the website

Base conclusions on the actual repository contents rather than assumptions.

