---
name: minimal design skill for a saas based platform
description: This skills is for building a polished, minimalist SaaS interfaces using high-contrast monochrome styling, compact typography, precise alignment, restrained borders, minimal corner radii, functional layouts, and smooth understated interactions. Suitable for marketing websites, developer tools, technical dashboards, and administrative applications.
---

# Minimal Technical SaaS Design System

## 1. Design Identity

Create interfaces with a minimalist, professional, technical SaaS aesthetic.

The visual identity is built around:

- Predominantly white surfaces.
- Strong black primary actions.
- Near-black typography.
- Neutral grey secondary text.
- Thin, subtle borders.
- Minimal corner rounding.
- Compact and consistent typography.
- Precise alignment.
- Generous but controlled whitespace.
- Functional information hierarchy.
- Restrained use of accent colors.

The interface should feel like a real professional software product rather than a decorative website template.

Prioritize functionality, clarity, consistency, and visual precision.

Avoid excessive decoration, gradients, glassmorphism, oversized rounded cards, colorful backgrounds, and unnecessary shadows.

## 2. Color System

Use a neutral-first palette.

Recommended starting tokens:

```css
:root {
  /* Main surfaces */
  --color-background: #ffffff;
  --color-surface: #ffffff;
  --color-surface-secondary: #f8f8f8;
  --color-surface-hover: #f3f3f3;
  --color-surface-active: #eeeeee;

  /* Typography */
  --color-text-primary: #111111;
  --color-text-secondary: #525252;
  --color-text-muted: #858585;
  --color-text-disabled: #a3a3a3;

  /* Borders */
  --color-border: #e5e5e5;
  --color-border-strong: #d4d4d4;

  /* Actions */
  --color-primary: #080808;
  --color-primary-hover: #292929;
  --color-primary-text: #ffffff;

  --color-secondary: #ffffff;
  --color-secondary-text: #111111;

  /* Status */
  --color-success: #16a34a;
  --color-warning: #d97706;
  --color-error: #dc2626;

  /* Accent */
  --color-accent: #4b00a8;
}
```

Rules:

- White should be the dominant surface color.
- Black should establish the primary action hierarchy.
- Grey should communicate secondary information and structure.
- Accent colors should be limited to meaningful interface elements.
- Never introduce gradients into the default design language.
- Avoid using multiple competing accent colors.

Use the accent color sparingly. It should not dominate the application.

## 3. Typography System

Typography is one of the most important elements of this design language.

Use a clean, modern sans-serif typeface.

Preferred font stack:

```css
font-family:
  Inter,
  "Helvetica Neue",
  Arial,
  sans-serif;
```

Use a consistent typographic hierarchy.

### Font weights

- 400: Regular body text and supporting descriptions.
- 500: Navigation, labels and secondary headings.
- 600: Section headings, buttons and important information.
- 700: Main headings and strong emphasis.

Avoid excessive boldness.

### Suggested typography scale

| Element | Font size | Weight |
|---|---:|---:|
| Main page heading | 20–24px | 600 |
| Section heading | 16–18px | 600 |
| Card heading | 14–16px | 600 |
| Body text | 14px | 400 |
| Navigation | 14–15px | 400–500 |
| Supporting text | 13–14px | 400 |
| Form labels | 14px | 500 |
| Small metadata | 12px | 400–500 |
| Button text | 14px | 500–600 |

These values should be adapted to the viewport and content density.

### Typography rules

- Prefer compact, readable text.
- Avoid unnecessarily large headings.
- Use normal mixed-case text.
- Do not capitalize entire headings.
- Maintain comfortable line heights.
- Keep supporting descriptions visually subordinate.
- Avoid excessive letter spacing.
- Use consistent text weights across similar components.

## 4. Buttons

Buttons should have a simple, solid, professional appearance.

### Primary buttons

- Black background.
- White text.
- Minimal corner rounding.
- Compact padding.
- Medium or semibold typography.
- No gradients.
- No unnecessary shadows.

Suggested CSS:

```css
.button-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  min-height: 36px;
  padding: 8px 16px;

  background: #080808;
  color: #ffffff;

  border: 1px solid #080808;
  border-radius: 2px;

  font-size: 14px;
  font-weight: 600;

  cursor: pointer;

  transition:
    background-color 160ms ease,
    border-color 160ms ease;
}

.button-primary:hover {
  background: #292929;
  border-color: #292929;
}
```

### Secondary buttons

- White background.
- Near-black text.
- Thin grey border.
- Minimal corner rounding.
- No heavy shadows.

### Text buttons

Use text-only actions for secondary operations where appropriate.

### Button consistency

- Keep button heights consistent within the same context.
- Use compact horizontal padding.
- Align icons with text.
- Avoid oversized pill-shaped buttons.
- Use clear disabled states.
- Provide visible keyboard focus.

## 5. Shapes and Corner Radii

Use minimal corner rounding.

Suggested radius tokens:

```css
:root {
  --radius-none: 0px;
  --radius-small: 2px;
  --radius-medium: 4px;
  --radius-large: 6px;
  --radius-pill: 999px;
}
```

Usage:

- Buttons: 2–4px.
- Inputs: 2–4px.
- Small containers: 2–4px.
- Larger panels: 2–6px.
- Circular avatars: 50%.

Do not use large rounded corners by default.

Avoid making every component look like a floating pill or rounded card.

## 6. Borders and Shadows

Borders should establish structure without attracting unnecessary attention.

Use:

```css
border: 1px solid #e5e5e5;
```

For stronger boundaries:

```css
border-color: #d4d4d4;
```

Rules:

- Prefer borders over shadows.
- Use horizontal separators to organize related content.
- Avoid heavy outlines.
- Avoid unnecessary container nesting.
- Use subtle surface changes to distinguish active elements.
- Reserve shadows for overlays and elements that genuinely require elevation.

Default cards and content sections should generally be flat.

## 7. Spacing and Alignment

Use a consistent spacing system.

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
}
```

Rules:

- Align related components precisely.
- Maintain consistent horizontal margins.
- Use predictable internal padding.
- Keep navigation compact.
- Separate sections using spacing and borders.
- Avoid unnecessary vertical gaps.
- Avoid overcrowding information-heavy areas.

Use whitespace to establish hierarchy rather than adding decorative containers.

## 8. Iconography

Use simple outline icons.

Preferred icon characteristics:

- Thin or medium strokes.
- Consistent stroke widths.
- Minimal detail.
- Neutral grey for secondary icons.
- Near-black for active icons.
- Consistent visual dimensions.

Recommended icon sizes:

- Navigation: 17–19px.
- Buttons: 15–17px.
- Section actions: 18–20px.
- Small utility controls: 14–16px.

Use Lucide icons or another consistent outline icon library.

Do not mix unrelated icon styles.

Avoid colorful illustrations for ordinary interface controls.

## 9. Navigation Design

Navigation should be compact, functional and predictable.

Choose the structure according to the application.

Possible patterns:

- Vertical sidebar.
- Horizontal navigation.
- Collapsible sidebar.
- Grouped navigation.
- Contextual sub-navigation.

### Sidebar principles

When a sidebar is appropriate:

- Use a clean surface.
- Separate it from the content with a subtle border.
- Group related navigation destinations.
- Use small uppercase section labels when helpful.
- Keep navigation rows compact.
- Use outline icons.
- Make active states clearly distinguishable.

### Active states

Use restrained treatments such as:

- Light grey background.
- Near-black text.
- Slightly stronger font weight.
- A subtle left-side indicator.

Avoid strong gradients, glowing effects and oversized active backgrounds.

### Navigation interactions

- Smooth hover feedback.
- Immediate active-state feedback.
- Consistent icon positioning.
- Clear keyboard navigation.
- No unnecessary bounce animations.

## 10. Application Header

Headers should be compact and functional.

Depending on the application, include relevant elements such as:

- Brand logo.
- Workspace selector.
- Page title.
- Search.
- Primary action.
- Help.
- Notifications.
- User profile.

Design rules:

- White background.
- Thin bottom border.
- Compact height.
- Consistent vertical alignment.
- Restrained icon sizes.
- Minimal decoration.

Do not include elements that do not serve the target application.

## 11. Dashboard Content

Dashboards should prioritize useful information over decorative presentation.

Use:

- Clear page headings.
- Short supporting descriptions.
- Relevant primary actions.
- Logical content groups.
- Readable tables.
- Compact information panels.
- Appropriate whitespace.

Avoid filling the dashboard with unnecessary statistic cards.

Use flat content sections when possible.

Choose a composition appropriate to the data rather than forcing everything into cards.

## 12. Tables

Use simple, structured tables.

Recommended styling:

- White or very light grey surfaces.
- Thin horizontal separators.
- Compact but comfortable row heights.
- Clear column headings.
- Consistent numerical alignment.
- Readable labels.
- Minimal hover backgrounds.

Avoid heavy grid lines and decorative table treatments.

Selected rows may use a subtle background tint and a narrow accent indicator.

## 13. Forms and Input Fields

Inputs should have a clean rectangular appearance.

Suggested styling:

```css
.form-input {
  width: 100%;
  min-height: 40px;

  padding: 9px 12px;

  background: #ffffff;
  color: #111111;

  border: 1px solid #e5e5e5;
  border-radius: 2px;

  font-size: 14px;
  font-family: inherit;

  outline: none;

  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}

.form-input:focus {
  border-color: #777777;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.05);
}
```

Rules:

- Keep labels visible.
- Use consistent field heights.
- Use clear descriptions.
- Keep form spacing predictable.
- Display validation messages close to their fields.
- Use simple rectangular selection controls.
- Avoid excessive input decoration.

## 14. Empty States

Empty states should be minimal and informative.

Use:

- A small outline icon.
- A concise heading.
- A short supporting description.
- A relevant primary action.

Avoid large illustrations, colorful backgrounds and unnecessary decorative cards.

Use centered or left-aligned composition depending on the surrounding content.

## 15. Dropdowns and Popovers

Use compact, clean dropdown interfaces.

Characteristics:

- White background.
- Thin border.
- Minimal corner radius.
- Restrained shadow where elevation is necessary.
- Compact menu items.
- Consistent padding.
- Clear hover and selected states.

Dropdowns should open and close smoothly.

Do not use exaggerated scaling or bouncing transitions.

## 16. Modals and Dialogs

Use simple modal surfaces.

Characteristics:

- White background.
- Thin border or restrained shadow.
- Minimal corner rounding.
- Clear heading.
- Short supporting text.
- Logical action placement.

Use a subtle background overlay.

Keep modal dimensions appropriate to the content.

Animations should be short and controlled.

## 17. Motion and Animation

All interactions should feel controlled, smooth and professional.

Use restrained transitions.

### Timing

| Interaction | Duration |
|---|---:|
| Hover | 120–160ms |
| Button | 150–200ms |
| Toggle | 180–220ms |
| Dropdown | 150–200ms |
| Modal | 150–220ms |
| Navigation | 150–200ms |
| Tabs | 150–200ms |

### Easing

Prefer:

```css
--ease-standard: cubic-bezier(0.2, 0, 0, 1);
```

### Animation rules

- No bounce.
- No elastic overshooting.
- No spring effects.
- No unnecessary rotation.
- No exaggerated scaling.
- No excessive entrance animations.
- No animation that delays interaction.

Prefer opacity and small positional changes over complex transformations.

Respect `prefers-reduced-motion`.

## 18. Marketing Website Adaptation

Apply the same visual principles to marketing pages.

Use:

- Strong typography hierarchy.
- Clean navigation.
- Restrained button styling.
- Clear section separation.
- Minimal decoration.
- Well-composed product demonstrations.
- Balanced content widths.
- Clear calls to action.

Marketing pages may use more expressive layouts than dashboards.

However, preserve the same underlying principles of clarity, restrained color, consistent typography and deliberate spacing.

Do not force every marketing page into the same hero or section arrangement.

## 19. Responsive Design

Maintain the visual identity across screen sizes.

Desktop:
- Use available screen space efficiently.
- Maintain precise alignment.
- Keep navigation compact.

Tablet:
- Adapt content columns.
- Adjust spacing.
- Maintain readability.

Mobile:
- Use an appropriate navigation drawer or compact navigation.
- Stack content logically.
- Preserve comfortable touch targets.
- Make tables usable.
- Prevent horizontal overflow.
- Keep forms accessible.

Do not simply shrink desktop components.

## 20. Design Implementation Rules

Before writing frontend code:

1. Understand the target product.
2. Identify its interface requirements.
3. Establish the design tokens.
4. Select an appropriate layout.
5. Define typography hierarchy.
6. Plan component consistency.
7. Implement responsive behavior.

During development:

- Reuse design tokens.
- Maintain consistent component styling.
- Avoid arbitrary CSS values.
- Keep interactions functional.
- Avoid unnecessary dependencies.
- Maintain semantic HTML.
- Use accessible controls.

## 21. Visual Quality Checklist

Before completing the project, verify:

- [ ] White and neutral surfaces are consistent.
- [ ] Primary buttons use solid high-contrast styling.
- [ ] Buttons have minimal corner rounding.
- [ ] Typography is compact and readable.
- [ ] Heading hierarchy is consistent.
- [ ] Borders are subtle.
- [ ] Shadows are restrained.
- [ ] Navigation is visually organized.
- [ ] Icons use a consistent outline style.
- [ ] Inputs have consistent dimensions.
- [ ] Tables are easy to scan.
- [ ] Empty states are minimal.
- [ ] Animations are smooth and non-bouncy.
- [ ] Responsive layouts work properly.
- [ ] No unnecessary gradients or decorative effects exist.

## FINAL DESIGN RULE

Build a professional, minimalist technical interface using restrained colors, compact typography, solid black primary actions, subtle borders, minimal corner radii, precise spacing and smooth interactions.

Preserve these visual characteristics consistently while independently adapting the layout, content, components and information architecture to the target product.

The design system should provide a recognizable visual language without forcing every project to share the same page structure.
