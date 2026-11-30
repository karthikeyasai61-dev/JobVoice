---
name: designs-skills
description: Premium flat website design skill. Use when designing, creating, redesigning, or polishing any website, landing page, homepage, web app UI, hero section, navigation, hamburger menu, card layout, form, pricing page, product page, dashboard surface, or public page. Read skills.md and anti_patterns.md first, then read this premium visual direction and finally read the designs.md file for the ultimate skilled human designer visuals and results.
---

# Designs Skills

## Purpose

This file is the premium design layer for the websites.

It does not replace `skills.md` or `anti_patterns.md`.

Use this file to create websites that look polished, intentional, flat, stylish, classic, and professional. The result should feel like a capable product designer shaped it, not like a basic template, a generic AI layout, or an effects-heavy agency demo.

The target is premium flat design: strong structure, tasteful color, good contrast, refined typography, useful interaction states, and beautiful components. Avoid spectacle. Avoid design tricks that make the site feel expensive but not useful.

## Required Reading Order

Before designing or coding any website, read these files in this order:

1. `skills.md`
   Use it for baseline product quality, UX, accessibility, responsiveness, workflow expectations, forms, auth, legal pages, states, security, and code quality.

2. `anti_patterns.md`
   Use it as the hard guardrail list. If this file says a pattern is forbidden, do not use that pattern unless the user explicitly asks for it.

3. `designs-skills.md`
   Use this file to raise the visual quality above the baseline. This file tells you what premium design to create after the basic rules and forbidden patterns are understood.

4. `designs.md`
   Then after reading all the 3 files which are `skills.md`, `anti_patterns.md` and `designs-skills.md` read this file for the ultimate skilled human designs. The designs.md tells you the versatile rules for the premium websites designs. First read those 3 files and then later read the designs.md file and then start applying the design rules 

If rules conflict, follow this priority:
1. Map the conflicts like 'The skills.md saying this for these kind of projects, designs but designs.md saying this to do. Then what should I do?'
2. Instruct the user
3. Wait until the user approves the current design approach


## Design Read

Before writing UI code, make a one-line design read:

`Reading this as: [website type] for [audience], with a [visual tone], using [layout and component direction].`

Examples:

- `Reading this as: SaaS landing page for business buyers, with a calm enterprise tone, using sharp typography, solid panels, and structured sections.`
- `Reading this as: e-commerce website for style-conscious shoppers, with a premium retail tone, using editorial product imagery, clean buying flows, and strong product hierarchy.`
- `Reading this as: dashboard web app for operators, with a serious product tone, using dense information layout, clear controls, and restrained visual polish.`

If the brief is unclear, infer from the product category. Ask only when two very different design directions would be equally valid.

## Premium Flat Design Target

Every website should feel:

- Human-made.
- Professionally designed.
- Premium without being flashy.
- Clear before it is clever.
- Confident without shouting.
- Flat, structured, and tactile.
- Trustworthy enough for a real company.

The page should not feel like:

- A quick starter template.
- A generic SaaS landing page.
- A random collection of sections.
- An AI-purple marketing page.
- A portfolio experiment with effects everywhere.
- A low-cost design with stock spacing and generic cards.

## Visual Thesis First

Before building sections, define the visual thesis in your own head:

- What is the brand personality?
- What is the primary conversion or user goal?
- What should users notice first?
- What should feel calm, strong, premium, or practical?
- What should be intentionally plain so the product feels trustworthy?

Then make every visual choice support that thesis. Do not decorate first and justify later.

## Layout Quality

Use layout as the main source of premium quality.

Strong layouts have:

- A clear page rhythm.
- Consistent section widths.
- Intentional whitespace.
- Predictable alignment.
- Balanced contrast between dense and open areas.
- Visual hierarchy that works before color is added.

Prefer:

- Left-aligned hero layouts for business, SaaS, enterprise, finance, legal, healthcare, productivity, and tools.
- Editorial image-led layouts for retail, hospitality, real estate, education, personal brands, and services.
- Dense but clean layouts for dashboards and operational tools.
- Section variety that still feels like one website.

Avoid repeating the same section pattern three times in a row. If one section uses image left and text right, the next major section should use a different composition: stacked content, split metrics, product detail row, compact feature list, comparison table, editorial band, or full-width CTA.

## Section Order

Follow the section order users expect for the website type.

For a public company or SaaS website:

1. Navigation.
2. Hero with clear offer and primary action.
3. Social proof or trust signals.
4. Core value or product explanation.
5. Feature or workflow sections.
6. Proof, use cases, integrations, or examples.
7. Pricing or conversion section when relevant.
8. FAQ or objection handling.
9. Footer with legal and contact links.

For e-commerce:

1. Navigation with search, account, wishlist, and cart.
2. Hero or campaign area.
3. Categories.
4. Featured products.
5. Product grids with filters and sorting.
6. Trust, delivery, returns, and support information.
7. Footer with policies.

For dashboards:

1. App shell.
2. Page title and primary action.
3. Key metrics.
4. Main work area.
5. Filters, search, and controls.
6. Recent activity, logs, or secondary insights.
7. Empty, loading, error, and permission states.

Do not invent unusual ordering unless the product category genuinely needs it.

## Typography

Typography should do more work than decoration.

Use:

- A strong sans-serif as the default for most websites includes Inter, Roboto, Open Sans, Lato and DM Sans
- One type family or one carefully paired display/body family.
- Clear H1, H2, H3, body, caption, label, and button styles.
- Line-height that makes body copy easy to read.
- Tight but readable headings.
- Consistent numeric styles for prices, metrics, and dashboard values.

Prefer modern sans fonts with character for premium work: Geist, Satoshi, Switzer, Neue Haas Grotesk style fonts, IBM Plex Sans, Plus Jakarta Sans, Manrope, or system UI when dependencies are limited.

Buttons, nav items, form labels, tabs, and filters must use readable sizes. Do not make UI labels tiny to fake sophistication. Use outline (or line/stroke) for the icons and buttons like download, back, forward, backward, home, search, etc. Use the popular open-source icons libraries like Lucide or Heroicons.

## Color Direction

Use a restrained palette with high contrast.

Build the palette from:

- One base background family.
- One primary text family.
- One border family.
- One primary action color.
- One accent color when needed.
- Semantic success, warning, danger, and info colors only where they carry meaning.

Premium color should feel deliberate:

- Use off-black instead of pure black.
- Use soft off-white or very light neutral instead of harsh blank white when appropriate.
- Use solid colors.
- Keep saturation controlled.
- Ensure every button, link, label, and form control has enough contrast.

Color should separate hierarchy, not decorate randomly.

If a brand color exists, make it the system accent and build the rest of the palette around it. If no brand color exists, choose one mature accent that fits the category.

## Contrast

Every important UI element must be readable at a glance.

Check:

- Primary CTA text against button background.
- Secondary buttons against page background.
- Placeholder text against input background.
- Form labels and helper text.
- Footer text.
- Cards and panels against the page background.
- Disabled state readability.
- Mobile nav contrast.

Do not ship pale gray text on pale backgrounds. Premium does not mean low contrast.

## Surfaces And Cards

Use cards only when the content needs grouping.

Good premium cards have:

- Purpose.
- Consistent radius.
- Subtle borders.
- Strong internal spacing.
- Clear title, body, and action hierarchy.
- A hover or active state only when clickable.

Prefer borders, spacing, and background shifts over heavy shadows.

Cards should not all look identical. Feature cards, product cards, pricing cards, testimonial cards, and dashboard cards each need their own hierarchy.

Never create six equal text cards when two strong sections or one well-composed comparison would communicate better.

## Buttons

Buttons should feel solid, calm, and easy to use.

Every button needs:

- Default state.
- Hover state.
- Focus state.
- Active state.
- Disabled state.
- Loading state when it triggers async work.

Primary buttons:

- Use strong contrast.
- Use clear action text.
- Stay visually consistent across the site.
- Do not wrap on desktop.
- Do not jump, float, bounce, glow, or pulse.

Secondary buttons:

- Use border, text weight, or subtle fill.
- Should not compete with the primary CTA.

Icon buttons:

- Use only for familiar actions or compact toolbars.
- Include accessible labels.
- Use visible labels for important actions.

Button labels should be plain and specific: `Start free trial`, `Book demo`, `Add to cart`, `Save changes`, `View pricing`, `Checkout`.

## Hero Sections

The hero must communicate the product clearly.

A premium hero has:

- Clear navigation above it.
- A headline users understand immediately.
- A short supporting paragraph.
- One primary CTA and optional secondary CTA.
- One strong visual, product proof, or trust signal.
- Enough space to feel designed, not so much that content disappears.

Hero copy should be direct. Avoid vague claims.

Good:

- `Manage vendor risk before renewals become expensive.`
- `Modern accounting software for multi-location restaurants.`
- `Premium skincare subscriptions, built around your routine.`

Weak:

- `Elevate your workflow.`
- `Unleash next-gen growth.`
- `The future of seamless experiences.`

The hero should fit the initial viewport on common laptop screens. Users should see the main CTA without hunting.

## Home Sections

Home sections should tell a story, not fill space.

Each section needs one job:

- Explain the problem.
- Show the product.
- Prove trust.
- Compare options.
- Present categories.
- Convert the user.
- Answer objections.

For each section, decide:

- What should the user learn here?
- What visual structure best supports that message?
- What action should the user take next, if any?

Do not add a section just because landing pages usually have many sections. Add sections because they move the user toward understanding or action.

## Navigation

Navigation should feel familiar and stable.

Desktop:

- Logo or brand name on the left.
- Primary nav links visible.
- Account or primary CTA on the right.
- One-line layout.
- Clear active states when applicable.

Mobile:

- Use a hamburger menu only on smaller screens.
- Keep the tap target at least 44px.
- Show a clear open and close state.
- Use a full-height drawer, sheet, or simple dropdown depending on site complexity.
- Include primary actions inside the menu.
- Prevent background scroll when the menu is open.
- Close on route change, outside click, escape key, and close button.

Do not hide important desktop navigation inside a hamburger menu.

## Forms

Forms must feel complete and trustworthy.

Every form needs:

- Visible labels.
- Inputs with clear boundaries.
- Helper text where useful.
- Inline validation.
- Error state.
- Success state.
- Loading state.
- Keyboard support.
- Mobile-friendly sizing.

Validation should happen before submission where possible. Never rely only on backend failure messages.

Use field grouping for longer forms. For multi-step flows, show progress and let users understand where they are.

## Pricing Sections

Pricing should be clear before it is persuasive.

Include:

- Plan names.
- Price.
- Billing period.
- Who each plan is for.
- Included features.
- Primary CTA per plan.
- Any trial, cancellation, or guarantee details.

Highlight one plan only when it is genuinely the recommended option. Do not make every plan visually loud.

Use comparison tables only when feature differences are meaningful. On mobile, convert wide comparisons into stacked cards or grouped feature lists.

## Product Cards

Product cards need commercial clarity.

Include:

- Product image.
- Product name.
- Price.
- Rating or review count when real.
- Variant or category when useful.
- Primary action.
- Wishlist or save action when relevant.

Product cards should be scan-friendly. Do not bury the price. Do not make the image too small. Do not use fake sale badges unless the sale exists.

## Dashboard Surfaces

Dashboards should feel like tools, not marketing pages.

Use:

- Dense but readable spacing.
- Clear page titles.
- Strong metric hierarchy.
- Tables or lists where data must be compared.
- Filters, search, and sorting where users expect them.
- Mobile cards instead of wide tables.
- Empty, loading, error, and permission states.

Avoid decorative hero sections in dashboards. The user came to work.

## Imagery

Use visual assets when they help the page feel real.

Use:

- Real product images.
- Real screenshots.
- Generated or sourced imagery that matches the product category.
- Simple illustrations only when they support the brand.
- Consistent aspect ratios.
- Reserved image dimensions to prevent layout shift.

Avoid:

- Random stock photos.
- Fake product screenshots made from rectangles.
- Decorative illustrations that explain nothing.
- Image overlays that make text hard to read.

If real assets are unavailable, use honest placeholders and make the design ready for real assets.

## Icons

Use one icon family per project.

Icons should:

- Match the product tone.
- Use consistent size and stroke weight.
- Support labels instead of replacing them for important actions.
- Improve scanning.

Do not mix icon styles. Do not use decorative icons where spacing or typography would work better.

## Interaction Design

Interactions should feel quiet and useful.

Use motion only for:

- Feedback.
- State changes.
- Menu open and close.
- Modal transitions.
- Loading or skeleton states.
- Small reveal moments that improve comprehension.

Preferred interactions:

- Subtle color change on hover.
- Clear focus outline.
- Gentle pressed state.
- Smooth menu open and close.
- Skeletons that match final layout.
- Toasts for transient feedback.
- Inline messages for form feedback.

Avoid interaction that calls attention to itself. Premium websites do not need elements constantly moving.

## Mobile Polish

Design mobile first.

Check:

- No horizontal scrolling.
- Tap targets at least 44px.
- Text does not overflow buttons or cards.
- Navigation is easy to open and close.
- Hero CTA is visible early.
- Forms are comfortable to fill.
- Tables convert to cards or collapsible groups.
- Sticky bars do not cover content.
- Footer links remain usable.

Mobile should not feel like the desktop design was squeezed down. It should feel deliberately composed.

## Footer

A professional public website footer needs:

- Brand name.
- Short company description where useful.
- Contact link or email.
- Legal links.
- Policy links relevant to the website type.
- Social links only when real.
- Address or company information when required by the product type.

The footer should be clean and useful. Do not use it as a dumping ground for random links.

## Copy Quality

Premium design fails when the copy sounds generic.

Write:

- Specific headings.
- Short paragraphs.
- Concrete button labels.
- Realistic product language.
- Helpful error messages.
- Plain legal and support labels.

Avoid:

- Startup cliches.
- Fake urgency.
- Fake testimonials.
- Cute but unclear section labels.
- Vague claims without proof.

Every visible string should make sense out of context.

## Component Completion Standard

Any component you create must include all states a real product needs.

For interactive components, include:

- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading when relevant.
- Error when relevant.
- Empty when relevant.
- Mobile layout.

For page sections, include:

- Desktop layout.
- Tablet layout.
- Mobile layout.
- Real spacing rules.
- Content hierarchy.
- Accessibility attributes where needed.

## Premium Checklist

Before considering a website done, check:

- `skills.md` was applied.
- `anti_patterns.md` was applied.
- The design read is clear.
- The page has a coherent visual thesis.
- The palette is restrained and consistent.
- The typography hierarchy is strong.
- The layout has intentional rhythm.
- The hero explains the product quickly.
- Primary actions are obvious.
- Buttons have complete states.
- Forms have labels and validation states.
- Mobile navigation works cleanly.
- Cards are not generic repeated boxes.
- Sections do not repeat the same layout endlessly.
- Images or product visuals feel real and relevant.
- Loading, empty, error, and success states exist.
- Footer includes required legal and contact links.
- Contrast is strong enough.
- No horizontal scrolling exists.
- No text overflows its container.
- The website feels premium while staying flat and usable.

## Final Rule

Do not stop at "not AI-looking."

The goal is a website that feels intentionally designed: mature, flat, clear, responsive, accessible, polished, and commercially credible.

Use `skills.md` for the baseline, `anti_patterns.md` for the hard limits, and this file for premium design judgment, but later use the designs.md file for the ultimate human design rules which instructs you the ultimate humanised designs.
