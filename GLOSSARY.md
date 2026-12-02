# Portfolio

Personal 3D portfolio showcasing Jamil Zarei's professional background, technical skills, and completed projects for Iranian and international hiring teams.

## Language

**Locale**:
One of the two supported presentation languages (`fa` RTL or `en` LTR), each served under its own URL prefix with `fa` as the default.
_Avoid_: Translation, language mode, i18n state

**Section**:
One of the top-level narrative stops along the single-page scroll (`Hero`, `About`, `Skills`, `Projects`, `Contact`) that drives camera and lighting transitions in the **Stage**.
_Avoid_: Page, slide, route

**Stage**:
The single continuous 3D visual backdrop rendered behind the page content that responds to scroll progress, pointer motion, and the active **Section**, adapting its visual density to the visitor's **Quality Tier**.
_Avoid_: Canvas, background, 3D widget

**Quality Tier**:
The runtime rendering profile selected for the visitor's device and accessibility preferences (`full` on capable desktops, `reduced` on mobile or low-power devices, `static` when reduced motion is requested or WebGL is unavailable).
_Avoid_: Performance mode, mobile mode, fallback flag

**Project**:
A showcased piece of completed work with localized description, technology stack, and external links (live demo and/or source repository), expandable into a **Project Detail** view.
_Avoid_: Case study, item, card, portfolio entry

**Project Detail**:
The focused view presenting a **Project**'s full description, highlights, and links without breaking the visitor's place in the portfolio.
_Avoid_: Detail page, popup, lightbox

**Skill Group**:
A thematic category of technical capabilities displayed in the Skills **Section**.
_Avoid_: Tag list, stack, badge group

**Contact Channel**:
A direct way for a visitor to reach Jamil (email with quick copy, phone, LinkedIn, GitHub, or contact form).
_Avoid_: Social link, CTA
