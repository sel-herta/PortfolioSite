# Portfolio site design document

## Direction

Use Carson Secrest’s portfolio as a reference for a personal, editorial one-page portfolio. The design should feel like a person introducing their work, not a product landing page: a strong name-led opening, a short human introduction, a chronological record of experience, and project cards with direct links. Keep the page open and readable, with expressive typography and a few personal photographs.

Reference: [carsonsecrest.me](https://www.carsonsecrest.me/). This document is based on the page’s accessible content and section order. A visual browser inspection was unavailable in this environment, so exact colors, typefaces, spacing, and animation details are intentionally not asserted.

## Goals

- Make the owner’s name, discipline, and strongest work clear in the first screen.
- Let visitors scan experience and projects without reading every detail.
- Give each project a concise description, technology context, and useful destination links.
- Keep navigation and contact paths easy to find on desktop and mobile.
- Preserve a personal voice through a portrait, candid work or event photos, and first-person copy.

## Page structure

1. **Header/navigation** — A compact, persistent or easy-to-return-to navigation with in-page links for About, Experience, Projects, and Contact. Resume is a distinct outbound action.
2. **Hero** — Name as the main visual statement, role or discipline directly below, then a one-line focus area. Include two actions: jump to projects and open the resume. A small scroll cue can invite exploration.
3. **About** — Section label, portrait, short first-person introduction, location or education context, and a social link. Keep copy to a few short paragraphs.
4. **Experience** — A chronological, newest-first timeline. Treat roles as milestones with organization, title, dates, a short impact summary, and optional photos or event moments between milestones. The reference signals a sideways-scroll timeline; use that on wide screens only if the cards remain discoverable and keyboard accessible. On narrow screens, switch to a vertical timeline.
5. **Education / coursework** — Compact supporting details after experience. Coursework may be a restrained, horizontally moving list or a static set of tags; avoid letting it compete with work history.
6. **Projects** — Lead with a small set of selected projects, then allow the rest to be browsed in a denser grid or expandable list. Each item should include title, concise outcome or problem statement, the owner’s contribution, technology tags, and links such as live demo, repository, or award context. Use project imagery where available.
7. **Contact/footer** — A friendly invitation to get in touch, followed by email, LinkedIn, GitHub, resume, copyright, and a back-to-top link.

## Layout and responsive behavior

- Use a centered content column with generous side gutters and clear separation between sections.
- Keep the navigation compact; at small widths collapse it into a simple menu or a short row of scroll links, while keeping the resume and contact easy to reach.
- Let the hero have the most visual space. The name should dominate, while supporting text and actions remain grouped and readable.
- Pair the About text with its image on larger screens; stack them on mobile.
- Timeline cards should reveal enough of the next item to suggest horizontal movement, and provide visible previous/next controls or a clear scroll affordance. Do not rely on wheel gestures alone.
- Project cards should form a multi-column grid on wide screens and a single column on phones. Preserve consistent image ratios and keep each card’s primary link obvious.
- Ensure the page works with reduced motion and does not require animation to reveal essential content.

## Visual system

The reference’s content suggests an expressive, editorial approach, but its exact visual styling could not be inspected. Use these as implementation guidance rather than claims about the reference:

- **Typography:** Pair a distinctive display face for the name and section headings with a highly legible sans-serif for body copy. Use restrained letter spacing for small labels and avoid tracking body text.
- **Hierarchy:** Oversized name; strong section headings; compact uppercase or spaced labels; quieter dates and metadata; body text kept to comfortable line lengths.
- **Color:** Choose a restrained neutral foundation with one accent color for links, active timeline markers, and calls to action. Check text and interactive states for WCAG AA contrast.
- **Surface treatment:** Prefer spacing, rules, and image crops to excessive borders, shadows, or rounded containers. Project cards may have a subtle surface distinction if needed for scanning.
- **Imagery:** Use authentic portraits, workplace or event photos, and project screenshots. Crop consistently and include meaningful alt text; decorative images should have empty alt text.
- **Motion:** Keep transitions brief and optional. Any horizontal timeline or reveal effect must have a non-animated, keyboard-usable path.

## Content model

Prepare content as reusable records so the page can grow without changing its hierarchy.

- **Profile:** name, role, focus areas, location, short introduction, portrait, resume URL, social URLs, email.
- **Experience entry:** organization, role, start/end dates, status, impact summary, optional image and caption.
- **Project entry:** name, short pitch, contribution, stack, image, demo/repository links, optional award or recognition.
- **Education details:** institution, credential, relevant coursework or activities.

Use specific outcomes and personal contributions in the copy. Keep project descriptions to one or two sentences and avoid listing technologies without explaining the work.

## Accessibility and interaction requirements

- Use semantic landmarks, a single page-level heading, and properly nested section headings.
- Make every navigation item, timeline control, project link, and back-to-top action keyboard reachable with a visible focus state.
- Provide meaningful accessible names for icon-only controls and distinguish external links where useful.
- Maintain readable contrast, scalable text, and sensible focus order.
- Avoid autoplaying media and respect `prefers-reduced-motion`.
- If coursework or other content moves automatically, provide a pause mechanism or make the movement user-controlled.

## Success criteria

- A first-time visitor can identify the person, their focus, and a route to selected work immediately.
- Experience and projects are scannable, with dates, roles, contributions, and links easy to distinguish.
- All core content and actions work at mobile widths and with keyboard navigation.
- The page remains personal and image-rich without sacrificing fast loading or clear reading order.
