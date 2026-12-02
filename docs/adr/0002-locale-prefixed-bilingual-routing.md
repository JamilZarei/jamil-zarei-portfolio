# Locale-prefixed bilingual routing (`/fa` and `/en`)

We serve the portfolio under explicit **Locale** URL prefixes (`/fa` in RTL and `/en` in LTR), redirecting `/` to `/fa` by default, rather than toggling language solely in client state. Separate URLs enable clean SEO metadata, accurate `lang` and `dir` attributes on the initial HTML response, and shareable links tailored to either Persian or international employers.

## Considered Options

- **Client-side toggle on `/`**: Simpler routing, but breaks shareable localized URLs, hurts SEO for Persian/English queries, and risks LTR/RTL layout flash on hydration.
- **Defaulting `/` to `/en`**: Considered initially for international traffic, later switched to `/fa` so Persian visitors land directly on the Persian version while keeping `/en` one click away.
