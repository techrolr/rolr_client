# Changelog - Register Page Redesign

## Date: 2026-06-28

### Summary
Redesigned the main registration entry page to use a modern split-screen layout. The left column features a rounded brand pane displaying the background illustration pattern `Auth_pic.png`, the `Rolr` logo, an application preview mockup `Auth_Slides.png`, and a bottom glassmorphic block summarizing the platform value. The right column renders the sign-up path selector card allowing users to interactively choose between Job Seeker and Employer registration forms before proceeding.

### Modifications
- **[page.tsx](file:///c:/Users/User/Desktop/workswipe_client/app/register/page.tsx)** (Lines 1-180): Built a custom split-screen layout replacing the previous single-card `AuthShell` wrapper. Integrated state management for the role selection (`job-seeker` vs `employer`), styled option card cards with check indicators, and implemented path redirection upon button click.
- **[layout.tsx](file:///c:/Users/User/Desktop/workswipe_client/app/register/layout.tsx)** (Lines 1-16): Converted to a client-side component, imported `usePathname` from `next/navigation`, and conditionally rendered `AccountNavbar` so that it is completely hidden on the `/register` entry route.
- **[AuthBanner.tsx](file:///c:/Users/User/Desktop/workswipe_client/components/auth/AuthBanner.tsx)** (Lines 1-38): Created a reusable, premium split-screen banner component rendering the background pattern, brand logo, mock slide images, and glassmorphic overview.
- **[page.tsx](file:///c:/Users/User/Desktop/workswipe_client/app/register/job-seeker/page.tsx)** (Lines 1-280): Redesigned the registration screen to render the reusable `AuthBanner` on the left and a unified, premium signup form on the right containing input blocks for Full Name, Email, Password, and Confirm Password matching the design.

## Commit Draft - Short
`feat: redesign job-seeker registration and extract reusable auth banner`

## Commit Draft - Long
- Extracted the left-side brand banner layout into a reusable `AuthBanner` component located in `components/auth/AuthBanner.tsx`.
- Integrated `AuthBanner` inside the entry registration selection page (`app/register/page.tsx`) and the job-seeker registration page (`app/register/job-seeker/page.tsx`).
- Redesigned the job-seeker registration page to render a clean, single-screen signup form with inputs for Full Name, Email, Password, and Confirm Password, custom show/hide toggles, real-time matching checks, and an automated backend default location parameter.
- Upgraded the job-seeker registration success screen block to maintain layout consistency.
- Conditionally hid the `AccountNavbar` header bar on `/register` using route pathname matching in `app/register/layout.tsx`.

---

## Date: 2026-11-19

### Summary
Redesigned the Employer registration page (`app/register/employer/page.tsx`) to match the Job Seeker registration page (`app/register/job-seeker/page.tsx`) and the Figma mockup, and made validation hints prominently visible on both pages:
- **Employer Page Redesign:** Replaced the previous multi-step dark-mode shell with the modern split-screen layout. The left column renders `AuthBanner` customized for employers with the Nia Bello candidate match card, background branding, and the "SWIPE INTO YOUR NEXT HIRE" glassmorphic card. The right column renders a unified, single-step signup card with Business Name, Email, Password, and Confirm Password matching the design.
- **Floating Real-Time Validation Tooltips:** Restored and enhanced the floating tooltip hint system across both Job Seeker and Employer registration pages. Tooltips appear directly beneath the active input during focus/typing (`bg-slate-900/95 backdrop-blur-md` with upward caret arrow, `pointer-events-none`, and `z-30`), showing real-time emerald checkmark badges as requirements are met. Subtle error text is shown upon blur if an entered field remains invalid.
- **Fullname Live Validation:** Enforced the requirement that full name must have at least 2 names separated by a single space, with each name having at least 2 characters (no single character names allowed). Provided live tooltip checklist guidance while typing.
- **Email & Confirm Password Guidance:** Added real-time email format validation and password matching indicators within floating tooltips.

### Modifications
- **[page.tsx](file:///c:/Users/User/Desktop/workswipe_client/app/register/employer/page.tsx)** (Lines 1-507): Rebuilt with modern split-screen layout mirroring job-seeker and candidate card mockup. Integrated floating tooltips for Business Name, Email, Password, and Confirm Password with live checkmarks.
- **[AuthBanner.tsx](file:///c:/Users/User/Desktop/workswipe_client/components/auth/AuthBanner.tsx)** (Lines 1-56): Added customizable props (`imageSrc`, `imageAlt`, `title`, `subtitle`, `imageMaxWidthClass`) to allow reuse for both Job Seeker and Employer registration flows.
- **[page.tsx](file:///c:/Users/User/Desktop/workswipe_client/app/register/job-seeker/page.tsx)** (Lines 1-447): Implemented floating tooltips for Full Name (2+ names, min 2 chars per name), Email, Password (8+ chars, uppercase, lowercase, number, symbol), and Confirm Password. Ensured tooltips float without shifting layout, update in real-time, and preserve clean form styling.

## Commit Draft - Short
`feat(auth): restore floating validation tooltips with live checkmarks on registration pages`

## Commit Draft - Long
- Re-implemented the floating tooltip hint popovers for both Job Seeker and Employer registration pages (`app/register/job-seeker/page.tsx` and `app/register/employer/page.tsx`).
- Styled tooltips as modern dark glassmorphic cards (`bg-slate-900/95`, backdrop blur, upward pointer arrow, `shadow-2xl`) anchored to the active input with `z-30` and `pointer-events-none`.
- Added live validation checklist badges (`✓`/`○`) for Full Name (2 names min 2 chars each), Email, Password combination (8+ chars, uppercase, lowercase, number, symbol), and Confirm Password match.
- Added graceful blur fallback error messages if user leaves an invalid field.
- Verified TypeScript compilation and ESLint across all modified files.
