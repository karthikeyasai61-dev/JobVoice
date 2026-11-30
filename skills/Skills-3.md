# Docker-Inspired Enterprise Web Design System

## 1. Skill Purpose

This skill defines a professional website design language inspired by the UI/UX design of https://www.docker.com/.

Use this skill whenever creating a new website, landing page, SaaS platform, dashboard, developer tool, or business website.

The objective is to reproduce the reference website's design philosophy, visual hierarchy, layout composition, spacing, interaction patterns, and user experience while adapting the actual branding, colors, typography, content, and functionality to the target project.

**Important:** Do not recreate Docker's website content or branding. Recreate its design quality and visual approach for the project being developed.

## 2. Overall Design Philosophy

Follow these principles:
- Use the docker style like the buttons, texts, cards, colours, contrasts, cards placements.
- Modern, professional, enterprise-grade visual appearance.
- Strong typography and clear visual hierarchy.
- Generous whitespace without making the website feel empty.
- High-contrast text and backgrounds.
- Clean, carefully structured layouts.
- Product-focused visual storytelling.
- Large, visually engaging hero sections.
- Consistent spacing and alignment throughout the website.
- Minimal unnecessary decoration.
- Every section should have a clear purpose.
- Only use the blue, white #ffffff, black as colours
- Prioritize a human-designed appearance over generic AI-generated website layouts.

Avoid:
- Generic SaaS templates.
- Excessive rounded cards.
- Unnecessary gradients.
- Excessive shadows and glassmorphism.
- Random decorative elements.
- Overcrowded layouts.
- Repeated identical section designs.
- Lime green colour, dark forest green colour, or any other colours like red, yellow, etc

## 3. Color System

Use a restrained color palette.

- Primary brand color: Adapt to the target project's identity.
- Primary background: White or a suitable clean neutral background.
- Secondary background: Subtle neutral surfaces for visual separation.
- Primary text: Strong dark contrast.
- Secondary text: Muted neutral shades.
- Borders: Subtle, low-contrast borders.
- CTA buttons: Strong brand-color contrast.

Use solid colors instead of gradients.

Do not blindly copy Docker's brand colors. Extract the target project's existing brand identity and apply the same contrast and color hierarchy.

Maintain consistent colors across navigation, buttons, links, cards, illustrations, and interactive elements.

## 4. Typography

Typography is a major part of the design.

Follow these rules:

- Use a modern, clean sans-serif font.
- Use large, bold headlines for major sections.
- Use clear font-weight differences between headings and body text.
- Maintain comfortable line heights.
- Keep paragraph widths controlled for readability.
- Use strong contrast between headings and supporting descriptions.
- Avoid unnecessarily small text.

Suggested hierarchy:

- Hero heading: 56–76px desktop.
- Section heading: 38–52px desktop.
- Subheading: 20–26px.
- Body text: 16–18px.
- Supporting labels: 12–14px.

Adjust sizes responsively.

## 5. Header and Navigation

Create a professional horizontal navigation system.

Desktop:
- Logo positioned on the left.
- Primary navigation links arranged horizontally.
- Important CTA positioned towards the right.
- Organized dropdown menus for complex navigation.
- Comfortable horizontal spacing.
- Clear hover and active states.

Dropdown behavior:
- Open on hover and keyboard interaction where appropriate.
- Use clean dropdown panels.
- Organize links into meaningful groups.
- Include short descriptions when they improve navigation.
- Prevent accidental closing when moving the pointer into the dropdown.

Mobile:
- Replace desktop navigation with a mobile menu.
- Use a clean menu panel or drawer.
- Ensure all navigation items remain accessible.
- Prevent horizontal overflow.

Keep navigation visually consistent across all pages.

## 6. Hero Section

The hero section should immediately communicate the product's purpose.

Follow this composition:

1. Optional announcement or promotional banner.
2. Large, bold headline.
3. Concise supporting description.
4. Primary CTA.
5. Optional secondary CTA.
6. Strong visual demonstration of the product or service.

Hero design rules:

- Use a strong headline with controlled line breaks.
- Avoid unnecessarily long descriptions.
- Keep the main message visually dominant.
- Use appropriate whitespace around the content.
- Product screenshots, illustrations, diagrams, and interface previews should support the message.
- Avoid generic stock imagery when a real product demonstration is more appropriate.

The hero must communicate the website's purpose within a few seconds.

## 7. Section Composition and Page Storytelling

Use a structured storytelling approach.

Recommended homepage sequence:

1. Announcement banner.
2. Hero section.
3. Customer logos or credibility indicators.
4. Main product capabilities.
5. Product demonstrations.
6. Benefits and use cases.
7. Technical or feature explanations.
8. Customer testimonials and statistics.
9. Product downloads or resources, when relevant.
10. Blog or latest updates, when relevant.
11. Final CTA.
12. Comprehensive footer.

Adapt the sequence to the actual project. Do not add irrelevant sections just to fill space.

### Section layout variations

Alternate between:

- Full-width headline sections.
- Two-column text and visual layouts.
- Large product demonstration areas.
- Multi-column feature presentations.
- Customer logo strips.
- Statistics sections.
- Testimonial compositions.
- Editorial content cards.
- Strong CTA sections.

Do not make every section look like a collection of identical cards.

## 8. Product Demonstrations and Visual Content

Product visuals are an important part of this design language.

Use:
- Real application screenshots.
- Dashboard previews.
- Browser or application mockups.
- Technical diagrams.
- Feature illustrations.
- Product demonstrations.
- Relevant interface components.

Visuals should be large enough to communicate the product clearly.

Avoid unnecessary decoration around screenshots.

Use consistent image ratios, alignment, and spacing.

Do not invent product screenshots or claim that a mockup represents a real implemented feature.

## 9. Cards and Content Containers

Cards should be used selectively.

Rules:
- Use clean backgrounds.
- Use subtle borders when separation is needed.
- Avoid excessive shadows.
- Use consistent internal padding.
- Maintain clear heading and description hierarchy.
- Keep card content concise.
- Use appropriate visual hierarchy between primary and secondary cards.

Cards should feel like intentional parts of a larger composition, not isolated UI blocks.

## 10. Buttons and Interactive Elements

Buttons should have clear visual priority.

Primary buttons:
- Strong brand-color background.
- High-contrast text.
- Clear hover state.
- Comfortable padding.
- Consistent height and radius.

Secondary buttons:
- Outline, neutral, or text-based appearance.
- Visually subordinate to primary actions.

Interactive feedback:
- Hover transitions: 0.2s.
- Focus transitions: 0.2s.
- Switch toggles: 0.2s.
- Card opening/pop-in: 0.2s.

Use subtle movement and opacity changes.

Avoid exaggerated scaling, bounce, and spring animations.

## 11. Navigation Section Transitions

When switching between main navigation sections, implement a smooth left-to-right sliding entrance.

Animation specification:

- Duration: 0.5s.
- Starting position: translateX(-50px).
- Ending position: translateX(0).
- Starting scale: 0.96.
- Ending scale: 1.
- Easing: cubic-bezier(0.22, 1, 0.36, 1).
- Opacity: 0 to 1.

The animation must:
- Move continuously from left to right.
- Stop smoothly at its destination.
- Have no overshooting.
- Have no bouncing or spring effects.
- Never move backwards before settling.

Use this animation only where section navigation transitions are appropriate.

## 12. Hover and Scroll Interactions

Implement interactions carefully.

- Navigation links should have subtle hover feedback.
- Cards may have subtle border or background changes.
- Buttons should clearly communicate interactivity.
- Dropdown menus should open smoothly.
- Carousels should have intuitive controls.
- Scroll-based animations should be restrained.
- Avoid excessive parallax and distracting movement.

Respect reduced-motion preferences.

Do not animate every element simply because animations are available.

## 13. Footer Design

Create a structured, comprehensive footer.

Possible layout:

- Company logo and short description.
- Product links.
- Solutions or service links.
- Developer resources.
- Company information.
- Social media links.
- Legal and privacy links.
- Copyright information.

Use multiple columns on desktop and reorganize them into accessible groups on mobile.

## 14. Responsive Design

Use a mobile-first implementation approach.

Desktop:
- Large typography.
- Spacious section layouts.
- Multi-column compositions.
- Full navigation.

Tablet:
- Reduce spacing and typography appropriately.
- Reorganize multi-column layouts.
- Preserve content hierarchy.

Mobile:
- Single-column content where appropriate.
- Compact navigation.
- Full-width CTA buttons when useful.
- Proper image scaling.
- Comfortable touch targets.
- No horizontal overflow.
- Readable typography.

Do not simply shrink the desktop layout. Redesign the composition for smaller screens.

## 15. Accessibility and UX

Follow professional accessibility practices:

- Semantic HTML.
- Proper heading hierarchy.
- Accessible navigation.
- Keyboard-operable dropdowns and menus.
- Visible focus states.
- Appropriate color contrast.
- Descriptive button labels.
- Alternative text for meaningful images.
- Reduced-motion support.

Ensure interactions remain intuitive and predictable.

## 16. Technical Implementation

Use the project's existing technology stack.

For HTML, CSS, and JavaScript:
- Use reusable CSS variables.
- Use reusable components where appropriate.
- Keep styles organized.
- Avoid unnecessary dependencies.
- Implement responsive layouts with CSS Grid and Flexbox.
- Use CSS transitions and keyframes appropriately.

For React:
- Build reusable components.
- Keep page sections modular.
- Separate layout, styling, and application logic.
- Avoid unnecessary re-rendering.
- Maintain accessible interactive states.

Do not introduce a new framework or dependency without a genuine technical reason.

## 17. Mandatory Development Workflow

Before implementing the design:

1. Understand the target project's functionality and content.
2. Identify its brand identity.
3. Establish typography and color tokens.
4. Plan the page hierarchy.
5. Design the navigation system.
6. Plan responsive layouts.
7. Identify the appropriate reusable components.
8. Implement the complete design.

After implementation:

1. Test desktop layouts.
2. Test tablet layouts.
3. Test mobile layouts.
4. Test every navigation interaction.
5. Test hover and focus states.
6. Check animation smoothness.
7. Check spacing and alignment.
8. Remove unnecessary visual elements.
9. Verify that all existing functionality still works.

Do not stop after producing a visually attractive first screen. Every section and page must follow the same design system.

## 18. Final Design Quality Standard

The completed website should feel like a professionally designed enterprise product website.

Prioritize:

- Strong visual hierarchy.
- Excellent typography.
- Consistent spacing.
- Product-focused storytelling.
- Thoughtful content composition.
- Clean interactive behavior.
- Responsive layouts.
- Consistent design language.

The final result should capture the visual quality and UX philosophy of the Docker website while remaining an original design for the target project's identity and purpose.

**Golden rule:** Recreate the design principles, not the website itself.