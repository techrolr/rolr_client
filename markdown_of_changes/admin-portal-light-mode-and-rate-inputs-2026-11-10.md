# Changelog: Admin Portal Light Mode & Employer Rate Inputs Fix

**Date:** 2026-11-10  
**Summary:** Implemented comprehensive light mode theming across all Admin portal surfaces (`/admin/*`), added a live ThemeToggle to the admin topbar with persistent user theme preferences, and resolved an input layout overlap in `HireModal` where the currency prefix overlapped the placeholder.

---

## 1. Modifications & Affected Files

### A. Employer Hire Offer Rate Inputs Layout
- [`components/employer/HireModal.tsx`](file:///c:/Users/User/Desktop/workswipe_client/components/employer/HireModal.tsx#L322-L393)
  - Fixed flex container alignment to `flex items-stretch rounded-xl border overflow-hidden`.
  - Replaced `w-full` with `flex-1 min-w-0` on number inputs to prevent CSS flex item stretching and overlapping with the prefix badge.
  - Added dedicated styling `min-w-[68px]` and explicit `border-r border-slate-200 dark:border-slate-700` to the currency badge.
  - Updated input placeholders to cleanly formatted numbers (`6000`, `4500`) eliminating scientific notation and placeholder collision.

### B. Admin Portal Adaptive Theming (Light Mode Support)
- [`components/shared/ThemeToggle.tsx`](file:///c:/Users/User/Desktop/workswipe_client/components/shared/ThemeToggle.tsx)
  - Verified toggle mechanism switching `.dark` class and `data-theme` attribute on `document.documentElement` with localStorage persistence.
- [`app/admin/layout.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/layout.tsx)
  - Integrated `<ThemeToggle />` into the admin top navbar next to notification bell and profile badge.
  - Converted sidebar background, navigation pills, and headers to adaptive `bg-white dark:bg-slate-900` and `border-slate-200 dark:border-slate-800`.
- [`app/admin/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/page.tsx)
  - Converted metric KPI cards, time range filter pills, interactive trend charts, and recent activity tables to light/dark.
- [`app/admin/offers/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/offers/page.tsx)
  - Adapted KPI summaries, search input, status pills, bilateral rate audit table, and pagination controls.
- [`components/admin/OfferDetailDrawer.tsx`](file:///c:/Users/User/Desktop/workswipe_client/components/admin/OfferDetailDrawer.tsx)
  - Converted slide-out audit drawer, rate comparison cards, bilateral contracts view, reject modal, and resend contracts confirmation modal to adaptive styling.
- [`app/admin/engagements/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/engagements/page.tsx)
  - Adapted active placements table, rate margins, status filter tabs, search bar, and early termination modal.
- [`app/admin/users/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/users/page.tsx)
  - Converted user search/filter bar, user list table, pagination, and user profile detail modal drawer to adaptive classes; cleaned up duplicate modal markup that caused a Turbopack JSX parsing error.
- [`app/admin/jobs/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/jobs/page.tsx)
  - Adapted job listings table, search/filter inputs, and job details & applicants drawer.
- [`app/admin/applications/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/applications/page.tsx)
  - Adapted pipeline metrics, applications table, filter pills, and application detail drawer.
- [`app/admin/matches/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/matches/page.tsx)
  - Adapted candidate-to-job match matrix, filter controls, and tabular match scores.
- [`app/admin/interviews/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/interviews/page.tsx)
  - Adapted grouped role accordions, session rows, AI score cards, transcript threads, and embedded audio player.
- [`app/admin/bookings/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/bookings/page.tsx)
  - Converted Google Meet sessions table, action dropdown menu, and pagination buttons.
- [`app/admin/notifications/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/notifications/page.tsx)
  - Converted broadcast notifications table, search inputs, audience pills, and filter bar.
- [`app/admin/security/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/security/page.tsx)
  - Adapted security dashboard shell and placeholder cards.
- [`app/admin/settings/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/settings/page.tsx)
  - Adapted system settings shell and cards.
- [`app/admin/login/page.tsx`](file:///c:/Users/User/Desktop/workswipe_client/app/admin/login/page.tsx)
  - Converted admin authentication container, login card, inputs, and footer links.

---

## 2. Commit Draft - Short
`feat: add full light mode support to admin portal and fix rate input layout`

## 3. Commit Draft - Long
```text
feat: add full light mode support to admin portal and fix rate input layout

- Implemented comprehensive light mode theming across all Admin portal surfaces (/admin/*) using adaptive Tailwind classes (e.g. bg-white dark:bg-slate-900, border-slate-200 dark:border-slate-800, text-slate-900 dark:text-white).
- Placed ThemeToggle in the top navigation bar of app/admin/layout.tsx for immediate user theme switching.
- Updated all sub-routes including Dashboard, Offers, Engagements, Users, Jobs, Applications, Matches, Interviews, Bookings, Notifications, Security, Settings, and Admin Login.
- Fixed input layout bug in components/employer/HireModal.tsx where the currency prefix overlapped the placeholder text in the rate input fields.
- Verified TypeScript compilation (0 errors across the entire codebase).
```

