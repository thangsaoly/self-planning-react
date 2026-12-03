# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

General everyday travelers planning personal trips who want a simple, unified travel journal and checklist without juggling scattered spreadsheets, notes, and apps.

## Product Purpose

Self-Planning Travel Planner consolidates trip planning and personal travel journaling into one workspace: organizing trips by status (Visiting, Upcoming, Visited), day-by-day itineraries, bookings, transport, map links, to-do lists, packing checklists, highlights, and travel cost tracking.

## Positioning

A straightforward, personal travel journal and checklist that works offline with automatic sync, paired with an optional secondary AI assistant (**Pisey**) that can reference the traveler's own trip details when asked.

## Operating Context

- Everyday travelers preparing before a trip (checklists, packing, bookings, budget estimates), referencing plans during a trip (offline-capable dashboard and interactive checkboxes), and keeping a record of visited trips afterward.
- Full-stack React 19 + Vite + Tailwind CSS v4 frontend backed by an Express.js + SQLite/Sequelize REST API with JWT authentication and OpenRouter-backed chat.
- Routes: `/` (Landing), `/about` (About), `/dashboard` (Protected Trip Dashboard with drag-and-drop status sections and Trip Detail / New Plan modals), `/profile` (Protected User Profile).

## Capabilities and Constraints

- Preserve all existing routes, authentication flows, offline caching/sync queue (`useOfflineSync`), drag-and-drop between trip status sections, Trip Detail inline checklist auto-saving, New Plan 3-step wizard, and Pisey chat widget.
- Keep the current dark-mode structure and polish/refine in place rather than replacing the architecture.
- No invented user counts, testimonials, press quotes, or unverified claims (e.g., remove generic "Join thousands of users" copy).
- Replace placeholder imagery (e.g., Minecraft Steve developer avatars, hotlinked third-party stock icons and external Cathay Pacific hero fallback) with honest, consistent local/inline assets.

## Brand Commitments

- **Product name:** Self-Planning Travel Planner (short: Self-Planning).
- **AI assistant name:** Pisey (positioned as a secondary helper, not the primary headline).
- **Verified external links:**
  - Facebook: `https://web.facebook.com/profile.php?id=61595772407242`
  - GitHub: `https://github.com/thangsaoly/self-planning-react`
- **Creators:** Thang Saoly and Tiek Chhunhour.
- **Logo treatment:** Open to refinement/replacement as long as the Self-Planning name is preserved.

## Evidence on Hand

- Local imagery in `public/img/`: `hintersee.jpg`, `angkor-cambodia.jpg`, `dashboardBgImg.png`, `Self-Planning-Logo.png`, `mainImg.png`, `budget.png`, `planning.png`, `to-do-list .png`, `self-service.png`, `travel1.png`.
- No real customer testimonials, usage metrics, or verified user photos for the About page developers; do not fabricate them.

## Product Principles

1. **Checklist and journal first**: Keep everyday trip details (dates, tasks, packing, costs, itinerary) immediately scannable and effortless to update.
2. **Calm utility over hype**: Speak plainly to everyday travelers; avoid generic SaaS claims or loud decorative chrome.
3. **Resilient anywhere**: Support offline viewing and queued edits gracefully so travelers can rely on their plans on the road.
4. **Honest craft**: Every button, link, icon, and image should work cleanly and belong to one coherent system.
