# Universal Design Skills — Professional Human-Crafted Websites

First read 1. skills.md ---> 2. anti_patterns.md ---> 3. designs-skills.md ---> 4. designs.md

You need to choose the design style based on the user's project type. For example, Use the skills-2.MD if the website is about the software based platform and use skills-3.md for the website if it is a cloud based, or a saas based platform.

You need to get the design inspirations from the real world websites. For example, if the website is about ecommerce, then you need to think how the actual ecommerce websites look in the internet and you need to implement those designs in the user website designs like colours, banners, cart style, pages, checkout pages, products listing pages, offers pages, etc

## 0. Purpose

This is the **universal visual design standard** for all websites created by the coding agent.

It is not a project-specific design guide.

The agent must use these rules as the default visual direction for every new website unless the project's explicit requirements define a different visual identity.

The user expects websites that are:

- Professional
- Beautiful
- Human-designed
- Modern
- Clean
- Flat and visually controlled
- Interactive without being flashy
- Distinctive without being strange
- Polished without looking expensive-for-the-sake-of-expensive
- Easy to understand
- Responsive
- Accessible
- Product-appropriate

The user explicitly does **not** want websites that look like:

- AI-generated landing-page templates
- generic SaaS templates
- cyberpunk interfaces
- cryptocurrency websites
- gaming websites
- "future technology" concept pages
- portfolios overloaded with animation
- $10,000 agency-showcase websites whose design depends on heavy effects, 3D scenes, cinematic transitions, or WebGL

### Fundamental principle

> **Create a website that looks like a skilled human designer intentionally designed every section, rather than an AI assembling a collection of fashionable UI patterns.**

The design should feel expensive because it is **thoughtful**, not because it is **visually excessive**.

---

# 1. The Default Design Mental Model

Before writing UI code, mentally design the page first.

The agent must answer:

1. Who is using this website?
2. What is the user's primary goal?
3. What information matters most?
4. What is the primary action?
5. What should the user notice first?
6. What should they understand second?
7. What can be removed?
8. What visual structure best fits the content?

Do not begin with:

> "Which trendy component should I use?"

Begin with:

> "What is the clearest and most attractive way to communicate this content?"

---

# 2. The Universal Visual Style

The default style is:

**Flat + refined + structured + interactive + restrained**

"Flat" does not mean boring.

A flat interface can still have:

- excellent typography
- sophisticated spacing
- subtle borders
- layered surfaces
- beautiful buttons
- hover states
- elegant navigation
- responsive layouts
- meaningful animation
- strong visual hierarchy
- carefully selected imagery
- polished forms
- useful data visualization

The design should not require:

- 3D models
- glowing objects
- cinematic effects
- animated backgrounds
- particle systems
- giant gradients
- excessive blur
- WebGL
- complicated shaders

to look good.

Add elements not emojis, like add a key 🗝️ element as hero icons:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
  <path fill-rule="evenodd" d="M15.75 1.5a6.75 6.75 0 0 0-6.651 7.906c.067.39-.032.717-.221.906l-6.5 6.499a3 3 0 0 0-.878 2.121v2.818c0 .414.336.75.75.75H6a.75.75 0 0 0 .75-.75v-1.5h1.5A.75.75 0 0 0 9 19.5V18h1.5a.75.75 0 0 0 .53-.22l2.658-2.658c.19-.189.517-.288.906-.22A6.75 6.75 0 1 0 15.75 1.5Zm0 3a.75.75 0 0 0 0 1.5A2.25 2.25 0 0 1 18 8.25a.75.75 0 0 0 1.5 0 3.75 3.75 0 0 0-3.75-3.75Z" clip-rule="evenodd" />
</svg>
```

while setting up the password before the input field and mail 💌 element:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-mail preview-icon"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
```

before the mail input field. The elements should be in the outline (or line/stroke) based and those shouldn't be emojis. An eye open or closed based outliners for the password typing where clicking on the eye will show the password we are typing and again clicking it will cross strike the eye (eye slash) outliner and so, the password would be in hidden dots or stars form. Password strong, weak based professional UI design which is used in professional websites where it shows the requirement satisfied password requirements in green with a green tick in green circle or a green bar displayed or any other form and showing strong, very strong, weak based quotes on the screen below the password field and the red will be for the unsatisfied requirements like not including numbers in the password will be shown red and with a red tick in red circle under the password requirements satisfied points. Sometimes add the touch motions to the buttons like when tapped on a button with cursor or with hand, then the exact place where a touch made on button will have a bubble touch expanded over the button so that users can feel that the button is touched. Get icons from heroicons.com, lucide.dev.

## Icon Usage Guidelines

- **Primary Choice (React & Vanilla):** Always default to **Lucide Icons** (`lucide.dev`) for clean outline UI icons.
  - For React/Next.js: Use `lucide-react`.
  - For Vanilla HTML/CSS/JS: Use the Lucide CDN (`://unpkg.com`) with `data-lucide` attributes, or **Remix Icon** (`remixicon.com`) CSS classes (`ri-*-line`) if zero-JS icon rendering is preferred.
- **Secondary / Styling Variety:** If different stroke weights (`thin`, `light`, `bold`) are requested, use **Phosphor Icons** (`phosphoricons.com`).
- **Brand Logos & Specialized Icons:** For social media logos or niche icons missing from Lucide, use **Iconify** (`iconify.design`) via `@iconify/react` (React) or `<iconify-icon>` web components (Vanilla).
- **Constraint:** Never write raw, multi-path custom `<svg>` code from scratch for standard UI icons.
- Use the outline icons wherever possible but not deliberately use those icons just because there are outliners for that specific purpose. Just use them where we can genetically use, like using a back icon for forms with multiple pages/steps like In UI design, the back arrow icon (ArrowLeft or ChevronLeft) is primarily used in the top-left corner of a page, header, or modal to let users return to the previous screen in a sequence.

### Common Places to Use a Back Arrow

- **Detail & Sub-Pages:** Placed at the top-left of an item page (e.g., clicking a specific course, support ticket, or user profile from a list) to return to the main table or feed.
- **Multi-Step Forms & Wizards:** Used at the bottom-left or top-left of checkout flows, onboarding screens, or setup wizards to go back one step without losing entered data.
- **Mobile Headers & Drawers:** Placed in the top app bar on mobile views where there isn't enough space for a full sidebar or breadcrumb trail.
- **Nested Settings Menus:** Used inside sub-menus (like Settings → Billing → Payment Methods) to step back up one level.

### Where NOT to Use It

- **Main Top-Level Dashboard Pages:** Avoid putting a back arrow on primary sidebar destinations (like Dashboard, Courses, or Sales in your screenshot), because users switch between those using the sidebar rather than stepping backward.
- **Closing Popups or Modals:** Use an X (X icon) in the top-right corner instead of a back arrow when dismissing a standalone popup window.

### Icon Choice Tip for Your AI Agent

- Use ArrowLeft (←) for standard web page headers and form navigation.
- Use ChevronLeft (‹) for compact mobile headers, pagination, or tight breadcrumb links.

In UI design, the 3 dots icon (called a Kebab menu when vertical ⋮ or Meatball menu when horizontal ⋯) is used to hide secondary actions so the interface stays clean and uncluttered.

### Where to Use the 3 Dots Icon

- **Table Rows & List Items:** Placed at the far right of each row in a dashboard table (such as your Courses, Coupons, or Support Tickets lists) to hold actions like Edit, Duplicate, Archive, or Delete.
- **Cards & Media Posts:** Positioned in the top-right corner of content cards, user comments, or feed posts for options like Share, Report, Pin, or Copy Link.
- **Toolbar & Header Overflow:** Used at the end of a button group or page header when there are too many actions to fit cleanly on screen (especially on smaller mobile viewports).
- **Sidebar Item Hover Actions:** Appears when hovering over a specific item in a navigation list (like a folder, chat thread, or workspace) to Rename or Remove it.

### Vertical (⋮) vs. Horizontal (⋯) — Which One to Pick?

| Orientation | Lucide Icon Name | Best Used For |
|---|---|---|
| Vertical (⋮) | MoreVertical | Table rows, mobile app headers, and tight vertical lists. |
| Horizontal (⋯) | MoreHorizontal | Cards, horizontal toolbars, social posts, and inline text actions. |

### Rule of Thumb for Clean UI

Only put actions inside a 3-dot dropdown menu if they are secondary or destructive (like Delete). Keep the single most important primary action (like View or Approve) visible as a direct button next to the 3 dots so users don't have to hunt for it. 
---

# 3. The Design Hierarchy

Use this priority order:

1. Content
2. Information hierarchy
3. Layout
4. Typography
5. Spacing
6. Color
7. Components
8. Interaction
9. Imagery
10. Motion
11. Decorative effects

If a lower-priority item conflicts with a higher-priority item, remove the lower-priority item.

A beautiful animation cannot fix a poor layout.

A beautiful gradient cannot fix poor typography.

A fancy card cannot fix confusing information architecture.

---

# 4. Human-Crafted Design Rules

Every page should contain deliberate design decisions.

Avoid making every section follow the same formula:

```text
Heading
Paragraph
Three cards
Heading
Three cards
Heading
Three cards
CTA

That structure is one of the strongest signals of AI-generated website design.

Instead, vary the composition according to the content.

Possible structures:

split hero
editorial section
feature comparison
product screenshot section
asymmetric content block
timeline
process flow
large statistic + explanation
table + supporting text
visual + text
horizontal feature strip
detailed product section
interactive selector
FAQ
pricing comparison
report-style layout

Variation should be intentional, not random.

5. Do Not Design Everything as Cards

Cards are useful but massively overused in generated interfaces.

Use a card only when the content is logically independent.

Good uses:

product feature
metric
service
finding
plan
independent option
configuration group
article
user action

Do not put every paragraph into a rounded rectangle.

Do not put a card inside a card inside a card.

Avoid:

Page
 └── Card
      └── Card
           └── Card

unless there is a genuine information hierarchy requiring it.

6. Surface Design

Default to solid surfaces.

Example:

background: #ffffff;
border: 1px solid #e5e7eb;

or for dark interfaces:

background: #111827;
border: 1px solid #263244;

Use subtle elevation.

Do not make every surface float.

The visual difference between sections can come from:

background tone
spacing
borders
typography
alignment

rather than shadows.

7. Color System

Do not choose colors randomly.

Create a coherent palette containing:

background
surface
raised surface
border
primary text
secondary text
muted text
primary accent
accent hover
success
warning
danger
informational
Recommended neutral foundation

Light:

--bg: #F8FAFC;
--surface: #FFFFFF;
--surface-raised: #F1F5F9;
--border: #E2E8F0;
--text: #0F172A;
--text-secondary: #334155;
--text-muted: #64748B;

Dark:

--bg: #0B1220;
--surface: #111827;
--surface-raised: #172033;
--border: #263244;
--text: #F1F5F9;
--text-secondary: #CBD5E1;
--text-muted: #94A3B8;

Accent colors should normally occupy a small portion of the interface.

Do not make the entire website an accent color.

8. Color Selection Must Match the Product

Do not use the same blue-purple gradient for every website.

Choose the visual identity based on the product.

Examples:

finance → restrained navy / blue / white
cybersecurity → navy / blue / white
healthcare → calm blue / teal
education → warm blue / indigo / neutral
agriculture → restrained green / earth neutrals
creative product → stronger accent colors may be appropriate
luxury → neutral palette with one restrained accent
developer tooling → slate / blue / muted accent
ecommerce → neutral foundation with brand accent

The product's identity determines the accent.

The layout principles remain consistent.

9. Typography

Typography must carry much of the visual design.

Recommended families:

Inter
Geist
IBM Plex Sans
Manrope
Source Sans 3
Plus Jakarta Sans

Use a monospace font only where content is actually technical.

Recommended monospace:

JetBrains Mono
IBM Plex Mono
Geist Mono

Do not use monospace across an entire website to make it look technical.

10. Typography Must Have Hierarchy

A page should clearly distinguish:

eyebrow / label
title
subtitle
body
supporting text
metadata
caption
action

Do not make everything bold.

Do not make every heading enormous.

Do not use huge text merely to imitate modern startup websites.

Typography should respond to the amount and importance of content.

11. Spacing

Use a consistent spacing system.

Preferred base:

4
8
12
16
20
24
32
40
48
64
80
96
120

Use spacing to create hierarchy.

For example:

label
  8px
heading
  16px
description
  24px
action

Major sections should have substantially more space between them.

Do not fill every empty area.

Whitespace is a design element.

12. Containers

Use controlled content widths.

Typical:

max-width: 1200px;
margin-inline: auto;
padding-inline: 24px;

For dense application interfaces:

1100–1280px

may be appropriate.

Do not allow long paragraphs to span the entire screen.

13. Hero Sections

A hero is not automatically:

Huge heading
Generic paragraph
Two buttons
Gradient blob

The hero should visually establish the product.

Possible hero compositions:

Product-focused
Heading + explanation + action
                Product screenshot
Editorial
Small label
Large title
Supporting explanation
Primary action
Split visual
Content              Visual
Application
Page context
Primary action
Actual interface preview

Choose the structure based on the product.

Hero rules
one clear primary message
one primary action
optional secondary action
no unnecessary badge
no decorative object without purpose
no giant empty gradient
no forced animation
14. Buttons

Buttons should feel designed, not generic.

Use:

clear hierarchy
strong typography
comfortable padding
appropriate radius
visible hover
visible focus
disabled state
loading state where needed

Example:

.button {
  min-height: 42px;
  padding-inline: 16px;
  border-radius: 8px;
  font-weight: 600;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    transform 160ms ease;
}

Use restrained interaction.

A subtle 1–2px movement can be acceptable when appropriate.

Do not make buttons bounce, glow, or pulse continuously.

15. Button Hierarchy

Use:

Primary

The main action.

Secondary

A supporting action.

Tertiary / ghost

Low-emphasis navigation or utility action.

Destructive

Only for genuinely destructive operations.

Do not give every button the same visual weight.

A page should normally have one obvious primary action per major section.

16. Navigation

Navigation should be simple and functional.

Do not add links simply to make a navbar look complete.

Desktop navigation can use:

Logo
Product
Features
Resources
About
             Sign in
             Primary action

But only include items that actually exist.

Mobile navigation should use a clean menu button when necessary.

Do not create an oversized "hamburger menu" interface with unnecessary animation.

17. Sandwich / Hamburger Buttons

For mobile navigation:

use a recognizable menu icon
make the touch target at least approximately 44×44px
use a visible focus state
animate only if it improves orientation
ensure the opened menu is obvious
close it predictably
support keyboard navigation

Do not create a hamburger button with excessive morphing animations.

18. Cards

When cards are appropriate:

keep content hierarchy clear
use consistent padding
use restrained radius
use subtle borders
avoid excessive shadows

Recommended:

border-radius: 10px;
border: 1px solid var(--border);

Do not automatically use:

border-radius: 32px;

for every component.

19. Interactive Cards

Cards can be interactive.

Use:

subtle border change
subtle background change
small elevation change
clear cursor
keyboard focus

Avoid:

large scale transforms
glowing outlines
continuous movement
exaggerated tilt effects

Example:

.card {
  transition:
    border-color 160ms ease,
    background-color 160ms ease,
    transform 160ms ease;
}

.card:hover {
  transform: translateY(-2px);
}

Only use movement if it communicates that the element is interactive.

20. Forms

Forms should look calm and trustworthy.

Always use:

visible labels
descriptions when necessary
clear validation
logical grouping
proper focus state
clear error messages

Do not rely on placeholders as labels.

Avoid excessive rounded input fields.

Inputs do not need to look like pills.

21. Tables

Use real tables when information is tabular.

Good table design:

clear headers
restrained borders
comfortable row height
aligned numbers
readable density
useful status indicators

Do not replace every table with cards on desktop.

On mobile, consider:

horizontal scrolling
responsive column prioritization
alternate compact layouts
22. Modals, Drawers, and Dialogs

Use them only when they improve workflow.

Good dialog:

clear title
concise explanation
obvious primary action
obvious cancellation
appropriate width
keyboard support

Do not turn every interaction into a modal.

Prefer inline interaction when the task is simple.

23. Tabs

Tabs should represent genuinely related views.

Good:

Overview | Activity | Reports | Settings

Bad:

Using tabs merely to avoid designing a proper page.

Do not create 10+ tabs.

24. Dropdowns and Select Menus

Use native or accessible components where appropriate.

Dropdowns should:

clearly show current selection
have adequate width
have keyboard support
show selected state
avoid excessive animation

Do not use custom dropdowns when a standard select is sufficient.

25. Tooltips

Use tooltips for clarification, not essential information.

Essential information must remain visible.

Do not make users hover over 15 icons to understand the page.

26. Status Badges

Badges should be compact and semantic.

Examples:

Active
Pending
Completed
Warning
Critical
Draft

Do not turn ordinary text into pills.

27. Icons

Use one consistent icon family per project.

Recommended:

Lucide
Phosphor
Heroicons

Icons should support comprehension.

Do not use icons as decoration in every section.

Do not put a giant icon above every heading.

28. Imagery

Use imagery with purpose.

Prefer:

actual product screenshots
meaningful illustrations
diagrams
photographs relevant to the product
charts
interface previews

Avoid generic stock imagery when it does not add meaning.

Never automatically use:

hooded hackers
people typing in dark rooms
random server racks
generic handshake photos
floating 3D objects
random AI robots
abstract "technology" images
29. 3D and Heavy Visual Effects

Default rule:

Do not use 3D.

Use 3D only when the project specifically benefits from it.

Do not add:

Three.js scenes
WebGL objects
3D product models
rotating objects
cinematic cameras
particle simulations

simply to make a website appear premium.

The user explicitly prefers flat, professional design.

30. Animation Philosophy

Animation should communicate:

state
hierarchy
continuity
interaction

It should not exist merely to impress.

Preferred animation:

150–250ms UI transitions
subtle hover
menu opening
modal entrance
accordion expansion
loading indicators
meaningful chart transitions

Avoid:

long cinematic page transitions
scroll-jacking
excessive parallax
constantly moving backgrounds
particle fields
animated blobs everywhere
perpetual floating cards
text flying into the viewport from different directions
31. Page Transitions

Do not animate entire pages by default.

A normal website should feel immediate.

If page transitions are used:

keep them short
preserve orientation
avoid blocking interaction
support reduced motion
32. Backgrounds

Default background:

solid color
subtle tonal sections
restrained texture if necessary

Avoid:

animated gradients
star fields
grid overlays
circuit boards
Matrix code
glowing dots
particle networks
decorative binary streams

A background should support content rather than compete with it.

33. AI/Cyber/Tech Themes

Technology does not require stereotypical technology visuals.

For a cybersecurity site, professionalism can come from:

dark navy surfaces
precise typography
security status colors
structured dashboards
technical diagrams
data tables
clear architecture
restrained blue accents

For an AI site, do not automatically use:

purple gradients
glowing brains
neural-network animations
holographic interfaces
robot illustrations

For a developer site, do not automatically use:

terminal backgrounds
code rain
monospace everywhere

The product's actual function determines its visual language.

34. Data Visualization

Use charts only when data exists.

Choose chart types according to the question.

trend → line
comparison → bar
distribution → histogram
composition → stacked bar
relationship → scatter
exact values → table

Do not create decorative charts.

Do not invent data.

Do not use 3D charts.

Do not use excessive colors.

35. Dashboard Design

Dashboards should prioritize information.

Recommended hierarchy:

Page title
Context
Primary status

Important visualization / primary data

Supporting data

Secondary controls

Do not make every metric equally prominent.

A dashboard should answer:

What is happening?
What needs attention?
What changed?
What can I do?
36. Empty States

Empty states should be useful.

Bad:

Nothing here.

Better:

No reports have been generated yet.

Run an analysis to generate your first report.

[Run Analysis]

Never use empty states merely to fill space.

37. Loading States

Use:

skeletons
spinners where appropriate
progress indicators
meaningful status messages

For long processes:

Preparing analysis
Processing data
Generating results
Finalizing report

Do not fake percentages.

38. Error States

Errors should explain:

what happened
what the user can do
whether retrying is possible

Bad:

Something went wrong.

Better:

We couldn't load the report.

Check your connection and try again.

[Retry]

Never expose secrets or raw internal stack traces.

39. Accessibility

Accessibility is part of professional design.

Always consider:

semantic HTML
contrast
keyboard navigation
focus states
labels
alt text
reduced motion
touch targets
screen-reader names
error associations

Do not rely on color alone.

40. Responsive Design

Mobile should be deliberately designed.

Do not simply compress desktop.

Check:

navigation
typography
button sizes
spacing
forms
cards
tables
charts
dialogs
menus

Typical starting points:

< 640px       mobile
640–1024px    tablet
> 1024px      desktop

Let the content determine exact breakpoints.

41. Content Quality

Avoid generic AI copy.

Do not automatically write:

"Unlock the power of..."
"Revolutionize..."
"Transform your..."
"The future of..."
"Next-generation..."
"Seamlessly..."
"Unleash..."
"Cutting-edge..."

Prefer concrete descriptions.

Bad:

Unlock the future of intelligent digital transformation.

Good:

Upload a project, review its findings, and generate a security report.

The UI should explain the actual product.

42. Never Invent Credibility

Never invent:

customers
testimonials
reviews
certifications
awards
partnerships
user counts
revenue
performance statistics
security claims
compliance claims
logos

If the project does not have them, do not create them.

43. Avoid Generic AI Landing-Page Structure

Do not automatically produce:

Navbar
Hero with gradient
Trusted by logos
3 feature cards
Big gradient section
3 more cards
Testimonials
Pricing
FAQ
CTA
Footer

That is not a universal website structure.

Use only sections that the actual product requires.

A small product may need only:

Navbar
Hero
How it works
Product preview
Key capabilities
CTA
Footer

A complex product may need a completely different structure.

44. Section Design

Each section must have a purpose.

Before creating a section, ask:

What does this section help the user understand or do?

If there is no good answer, remove it.

Do not add sections merely to make the page longer.

45. Visual Rhythm

A professional page should have rhythm.

Vary:

section height
content width
visual density
alignment
text/image ratio

But maintain an underlying grid.

The page should feel intentionally composed, not randomly asymmetrical.

46. Design Consistency

Consistency does not mean repetition.

Keep consistent:

colors
typography
spacing scale
button behavior
border treatment
icon family
interaction language

Allow variation in:

section composition
content arrangement
imagery
information density
47. Design Tokens

Centralize the design system.

Example:

:root {
  --font-sans: "Inter", sans-serif;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
}

Avoid random spacing values unless there is a clear reason.

48. Component Quality Standard

Every reusable component should have:

default state
hover state where applicable
focus state
disabled state where applicable
loading state where applicable
error state where applicable
responsive behavior

Do not only design the happy path.

49. Interaction Quality

A professional interface should make interactions obvious.

Users should understand:

what is clickable
what is editable
what is selected
what is loading
what succeeded
what failed
what happens next

Do not depend on cleverness.

Predictability is a design feature.

50. The "Expensive Without Excess" Principle

The user wants a website that feels professionally made, but not like an extravagant agency showcase.

Therefore:

Make it feel expensive through:
excellent spacing
typography
consistency
precise alignment
quality components
restrained colors
useful interaction
good copy
meaningful imagery
polished responsive behavior
Do NOT make it feel expensive through:
3D
WebGL
cinematic animation
huge video backgrounds
excessive blur
glowing objects
particle effects
complicated transitions
unnecessary interactive scenes

The goal is:

High design quality, low visual noise.

51. AI-Slop Detection Checklist

Before finalizing any page, inspect it for these warning signs.

If several are present, redesign it.

Warning signs
excessive rounded rectangles
excessive cards
excessive gradients
purple/blue gradient everywhere
giant centered headline
generic badge above headline
floating glass cards
random icons
fake statistics
fake logos
generic testimonials
excessive pills
glowing borders
animated background
decorative blobs
meaningless 3D object
excessive scroll animations
repetitive three-column sections
generic marketing copy
excessive whitespace with no purpose
every button looking identical
every section following the same template
52. Human Designer Test

Ask:

If all decoration disappeared...

Would the layout still make sense?

If all animations disappeared...

Would the website still feel polished?

If all gradients disappeared...

Would the color system still work?

If all icons disappeared...

Would the information hierarchy still be clear?

If all cards became flat sections...

Would the composition still be good?

If the answer to several of these is "no", the design is relying too heavily on decoration.

Redesign the underlying composition.

53. Required Pre-Implementation Process

Before coding a page:

Step 1 — Understand the project

Read the project's requirements, existing design system, components, assets, and content.

Step 2 — Identify the user goal

Determine what the user needs to accomplish.

Step 3 — Create the information hierarchy

Identify:

primary information
supporting information
primary action
secondary actions
Step 4 — Choose a composition

Select the layout based on the content.

Do not default to cards.

Step 5 — Establish the visual language

Choose:

palette
typography
spacing
border treatment
radius
component style
Step 6 — Design interaction states

Plan:

hover
focus
active
selected
disabled
loading
error
empty
Step 7 — Implement responsively

Design mobile and desktop intentionally.

Step 8 — Review for AI slop

Remove anything that exists only because it looks trendy.

54. Priority Rules for the Coding Agent

When multiple instructions exist, use this priority:

Explicit project requirements
Existing project design system
Accessibility and usability
Functional correctness
Information hierarchy
This universal design system
Decorative styling

Never sacrifice functionality for aesthetics.

Never add decoration merely to make a page appear more impressive.

Never override a project-specific brand system without a reason.

55. Final Universal Rule

Do not design a website to look impressive. Design it so well that it becomes impressive.

The ideal result is:

Professional + flat + beautiful + interactive + intentional + human-designed.

Not:

Neon + futuristic + animated + 3D + over-designed + AI-generated.

The website should feel like a real product that could have been designed and shipped by a strong product/design team.

It should be visually memorable through composition and craftsmanship, not through visual noise.
"""

out = "/mnt/data/designs-skills.md"
pypandoc.convert_text(content, "md", format="md", outputfile=out, extra_args=["--standalone"])
print(out)

Analysis errored
import pypandoc

content = """# Universal Design Skills — Professional Human-Crafted Websites

## Purpose

This is the universal visual design standard for all websites created by the coding agent.

The default target is:

**Professional + flat + beautiful + interactive + intentional + human-designed.**

The website must feel carefully designed by a real product/design team, not assembled from an AI-generated template.

The user explicitly does NOT want:
- AI-slop landing pages
- generic SaaS templates
- cyberpunk aesthetics
- Matrix rain
- circuit-board backgrounds
- neon effects
- excessive gradients
- excessive glassmorphism
- 3D models
- WebGL scenes
- cinematic page transitions
- particle systems
- heavy animation
- decorative effects that exist only to look impressive

The design should feel high quality because of **craftsmanship**, not because of visual excess.

---

## 1. Core Design Philosophy

Design around:

1. User goal
2. Information hierarchy
3. Layout
4. Typography
5. Spacing
6. Color
7. Components
8. Interaction
9. Imagery
10. Motion
11. Decoration

Never reverse this priority.

Before coding, determine:
- Who is using the page?
- What is the user's main goal?
- What should be noticed first?
- What is the primary action?
- What information is secondary?
- What can be removed?

Do not start by selecting trendy components.

---

## 2. Flat Does Not Mean Boring

The default visual language is:

**Flat + refined + structured + interactive + restrained**

A flat website can still have:
- excellent typography
- sophisticated spacing
- subtle borders
- layered surfaces
- beautiful buttons
- hover states
- polished navigation
- responsive layouts
- meaningful animation
- strong visual hierarchy
- useful imagery
- elegant forms
- good data visualization

Do not depend on 3D, glow, particles, WebGL, or cinematic effects.

---

## 3. Human-Crafted Layouts

Do not repeat this formula throughout a page:

```text
Heading
Paragraph
Three cards
Heading
Three cards
Heading
Three cards
CTA

That is a strong AI-generated-site pattern.

Choose layouts based on content:

split hero
editorial section
asymmetric layout
product screenshot
timeline
process flow
comparison
table
report
feature strip
visual + text
large metric + explanation
interactive selector
FAQ
pricing
detail view

Variation must be intentional, not random.

4. Do Not Design Everything as Cards

Cards are structural components, not decoration.

Use cards only when content is logically independent:

feature
metric
finding
service
plan
option
configuration group
article

Do not put every paragraph into a rounded box.

Avoid nested cards unless the information hierarchy genuinely requires them.

Preferred default:

border: 1px solid var(--border);
background: var(--surface);
border-radius: 10px;

Use moderate radii:

6px compact controls
8–12px normal cards
12–16px large panels

Do not make everything pill-shaped.

5. Color System

Use a coherent palette:

background
surface
raised surface
border
primary text
secondary text
muted text
primary accent
hover accent
success
warning
danger
information

Recommended neutral foundation:

Light
--bg: #F8FAFC;
--surface: #FFFFFF;
--surface-raised: #F1F5F9;
--border: #E2E8F0;
--text: #0F172A;
--text-secondary: #334155;
--text-muted: #64748B;
Dark
--bg: #0B1220;
--surface: #111827;
--surface-raised: #172033;
--border: #263244;
--text: #F1F5F9;
--text-secondary: #CBD5E1;
--text-muted: #94A3B8;

Accent colors should normally occupy a small part of the interface.

Do not use the same blue-purple gradient for every project. The product should determine its accent.

Examples:

cybersecurity: navy / blue / slate
finance: navy / blue / green
healthcare: calm blue / teal
agriculture: restrained green / earth neutrals
education: blue / indigo / neutral
creative products: stronger accents where appropriate
developer tools: slate / blue / restrained accent
6. Typography

Recommended:

Inter
Geist
IBM Plex Sans
Manrope
Source Sans 3
Plus Jakarta Sans

Use one primary font family.

Optional monospace:

JetBrains Mono
IBM Plex Mono
Geist Mono

Use monospace only for genuinely technical content.

Typography should establish:

label
heading
subtitle
body
metadata
caption
action

Do not make every heading huge or bold.

7. Spacing

Use a consistent scale:

4
8
12
16
20
24
32
40
48
64
80
96
120

Whitespace is intentional design, not unused space.

Typical container:

max-width: 1200px;
margin-inline: auto;
padding-inline: 24px;

Dense applications may use 1100–1280px.

Do not allow long paragraphs to span the entire viewport.

8. Hero Sections

Do not automatically create:

Huge headline
Generic paragraph
Two buttons
Gradient blob

A hero should establish:

what the product is
who it is for
why it matters
what the user can do next

Possible compositions:

content + product screenshot
editorial hero
split visual
application preview
text + meaningful diagram

Use one clear primary action.

Do not add decorative objects just to fill empty space.

9. Buttons

Buttons must have:

clear hierarchy
appropriate padding
readable typography
hover state
focus state
disabled state when needed
loading state when needed

Use:

primary
secondary
tertiary/ghost
destructive

Do not make every button equally prominent.

A good button can use subtle motion:

transition:
  background-color 160ms ease,
  border-color 160ms ease,
  transform 160ms ease;

Avoid bouncing, glowing, or continuously pulsing buttons.

10. Navigation and Mobile Menus

Navigation should contain only real destinations.

Mobile menu buttons should:

have a touch target of about 44x44px or larger
have visible focus
clearly indicate open/closed state
support keyboard navigation
use restrained animation

Do not create elaborate hamburger transformations.

11. Interactive UI

Use interaction to communicate state.

Good:

subtle hover
focus
selected state
expanded state
loading
success
error
small elevation change

Avoid:

giant scale effects
glow
tilt cards
constant movement
excessive parallax

An interactive element should feel responsive, not theatrical.

12. Forms

Use:

visible labels
useful descriptions
logical groups
validation
clear errors
focus states

Do not rely on placeholder text as the label.

Inputs do not need pill shapes.

13. Tables, Tabs, Modals and Drawers

Use real tables for structured data.

Use tabs only for genuinely related views.

Use dialogs only when they improve the workflow.

Use drawers when secondary information should remain in context.

Do not turn every interaction into a modal.

14. Icons

Use one icon family per project.

Recommended:

Lucide
Phosphor
Heroicons

Icons should clarify meaning.

Do not put an icon beside every sentence or every heading.

Do not use giant icons to fill empty cards.

15. Imagery

Prefer:

real product screenshots
meaningful illustrations
diagrams
relevant photography
charts
interface previews

Avoid:

hooded hackers
people typing in dark rooms
generic server racks
random locks/shields
AI robots
unrelated stock imagery

If an image does not add meaning, remove it.

16. Cybersecurity / AI / Technology Themes

Technology does not require stereotypical technology visuals.

For cybersecurity, use:

precise typography
restrained navy/blue
structured dashboards
security status colors
meaningful diagrams
clear data presentation

Do NOT automatically use:

Matrix rain
terminal walls
circuit boards
binary streams
neon green
glowing nodes
cyberpunk graphics

For AI, do not automatically use:

purple gradients
glowing brains
neural-network animations
holograms
robots

For developer products, do not automatically use:

terminal backgrounds
code rain
monospace everywhere

The actual product determines the visual identity.

17. 3D and Heavy Effects

Default rule:

Do not use 3D.

Do not add:

Three.js
WebGL scenes
3D product models
rotating objects
particle simulations
shader effects
cinematic camera movement

unless the project specifically requires them.

The user prefers flat, professional interfaces.

18. Animation

Animation should communicate:

state
hierarchy
continuity
interaction

Good:

150–250ms transitions
menu opening
modal entrance
accordion expansion
loading indicators
meaningful chart transitions
subtle hover/focus changes

Avoid:

long cinematic transitions
scroll-jacking
excessive parallax
animated backgrounds
particles
floating cards
constantly moving blobs
text flying into the page
animation on every section

If the page still looks good with animation disabled, that is a good sign.

19. Backgrounds

Prefer:

solid colors
subtle tonal sections
restrained texture when useful

Avoid:

animated gradients
stars
circuit grids
Matrix code
particle networks
glowing dots
binary streams

Backgrounds should support content.

20. Dashboards and Data

Dashboards should prioritize information.

A useful hierarchy is:

Page title
Context

Primary status

Important data / visualization

Supporting data

Secondary controls

Do not create 12 identical metric cards just because the page is a dashboard.

Charts must answer real questions.

Do not invent data.

Do not use decorative 3D charts.

21. Empty, Loading and Error States

Empty states should tell users:

what is missing
why it matters
what to do

Loading states should communicate actual work.

Do not fake percentages.

Errors should explain:

what happened
what the user can do
whether retry is possible

Never expose secrets, tokens, or raw internal stack traces.

22. Accessibility

Always consider:

semantic HTML
sufficient contrast
keyboard navigation
visible focus
labels
alt text
reduced motion
touch targets
screen-reader names
error associations

Never communicate important information only through color.

23. Responsive Design

Do not simply shrink desktop.

Intentionally adapt:

navigation
typography
buttons
spacing
forms
cards
tables
charts
dialogs
menus

Starting points:

< 640px       mobile
640–1024px    tablet
> 1024px      desktop

Let content determine the exact breakpoints.

24. Content Rules

Do not use generic AI marketing language:

"Unlock the power of..."
"Revolutionize..."
"The future of..."
"Next-generation..."
"Seamlessly..."
"Unleash..."
"Cutting-edge..."

Prefer concrete language describing what the product actually does.

Never invent:

customers
testimonials
certifications
awards
statistics
partnerships
compliance claims
user counts
performance claims

If it does not exist, omit it.

25. Avoid the Generic AI Landing-Page Formula

Do not automatically create:

Navbar
Huge gradient hero
Trusted logos
Three feature cards
Large gradient section
Three more cards
Testimonials
Pricing
FAQ
CTA
Footer

Only create sections that the product actually needs.

A small website may only need:

Navbar
Hero
How it works
Product preview
Key capabilities
CTA
Footer

A complex product may need an entirely different structure.

Every section must answer:

What does this section help the user understand or do?

If there is no good answer, remove it.

26. Visual Rhythm

A professional page should have rhythm.

Vary:

section height
content width
density
alignment
text/image ratio

But maintain an underlying grid.

Do not create random asymmetry just to appear creative.

27. Design Tokens

Centralize design values:

:root {
  --font-sans: "Inter", sans-serif;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
}

Avoid scattered magic values.

28. Component Quality

Reusable components should have appropriate states:

default
hover
focus
active/selected
disabled
loading
error
responsive

Do not design only the happy path.

29. The "Expensive Without Excess" Rule

The website should feel professionally designed without looking like an extravagant agency showcase.

Make it feel expensive through:

excellent spacing
strong typography
precise alignment
restrained colors
consistent components
polished interaction
meaningful imagery
excellent responsive behavior
clear copy

Do NOT make it feel expensive through:

3D
WebGL
cinematic animation
giant video backgrounds
excessive blur
glow
particles
complicated transitions
unnecessary interactive scenes

Target:

High design quality, low visual noise.

30. AI-Slop Detection

Before finalizing, look for:

too many rounded rectangles
too many cards
too many gradients
purple/blue gradient everywhere
giant centered heading
generic badge above hero
glass cards everywhere
random icons
fake statistics
fake logos
fake testimonials
excessive pills
glowing borders
animated backgrounds
decorative blobs
meaningless 3D
excessive scroll animation
repeated three-column sections
generic marketing copy
empty space without purpose
identical buttons everywhere
every section using the same template

If several are present, redesign the page.

31. Human Designer Test

Mentally remove the decoration.

Remove gradients.

Does the design still work?

Disable animation.

Does it still feel polished?

Remove icons.

Is the information hierarchy still clear?

Remove cards.

Does the composition still make sense?

Remove shadows.

Is the structure still strong?

If the design collapses when decoration is removed, the underlying design needs improvement.

32. Required Design Process

Before implementing a new page:

Step 1 — Understand

Read the project requirements, existing components, assets, content, and design system.

Step 2 — Identify the user goal

Determine the primary task.

Step 3 — Build the information hierarchy

Identify primary information, supporting information, and actions.

Step 4 — Choose the composition

Select the layout that best fits the content. Do not default to cards.

Step 5 — Establish visual language

Choose palette, typography, spacing, borders, radius, and component treatment.

Step 6 — Design interaction states

Plan hover, focus, active, selected, disabled, loading, error, and empty states.

Step 7 — Implement responsively

Treat mobile as an intentional layout, not a shrunken desktop.

Step 8 — Remove AI slop

Delete anything that exists only because it looks trendy.

33. Instruction Priority

When rules conflict, use:

Explicit project requirements
Existing project design system
Accessibility and usability
Functional correctness
Information hierarchy
This universal design system
Decorative styling

Never sacrifice functionality for visual effects.

Never add decoration merely to make a page appear more impressive.

Final Rule

Do not design a website to look impressive. Design it so well that it becomes impressive.

The ideal result is:

Professional + flat + beautiful + interactive + intentional + human-designed.

Not:

Neon + futuristic + animated + 3D + over-designed + AI-generated.

The website should feel like a real product that a strong human product/design team could have designed and shipped.

It should be memorable through composition, typography, spacing, interaction, and craftsmanship, not visual noise.