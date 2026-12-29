# Ask Sila Anything — Project Architecture & UI Design System

This file provides the single source of truth for the codebase, UI design system, state patterns, and coding conventions for the **Ask Sila Anything** application.

---

## 1. Project Overview & Tech Stack
- **Application**: "Ask Sila Anything" (Interactive Q&A platform with Sila, real-time typing simulation, reactions, comments, design showcase, Telegram 2-way bot management, and admin dashboard).
- **Frontend Stack**: React 19 + Vite 6 + Tailwind CSS v4 + WebGL2 Liquid Glass UI (`bilalgursen/liquid-glass`) + Framer Motion + Iconsax React.
- **Backend Stack**: Node.js 22 LTS + Express + Drizzle ORM + Neon Serverless PostgreSQL (`@neondatabase/serverless` with `ws` WebSocket connection).
- **Telegram Bot Integration**: Real-time notifications on new questions, interactive swipe-to-reply answering directly from Telegram chat, `/pending` queue, `/status` diagnostics, and 6-digit 2FA / Password Reset OTP verification.
- **Storage & State**: Express REST API (`apiClient.js`) with client-side localStorage synchronization and optimistic UI updates (`storage.js`).
- **Icons**: Iconsax React (`iconsax-react`) with Linear/Bold variants.
- **Audio Engine**: Zero-asset Web Audio API synthesizer (`utils/soundEffects.js`).
- **Deployment**: Render Web Service (Dockerized Node.js 22) for Backend + Vercel for Frontend.

---

## 2. UI & Design System Invariants

### Typography
- **Headings (`<h1>` - `<h6>`)**: `"Racing Sans One", sans-serif`
- **Sila's Answers / Handwritten Notes**: `"Mali", cursive` (Use classes: `mali-regular`, `mali-medium`, `mali-semibold`)
- **Body & Controls**: System Sans / Inter / Outfit (`font-sans`, `font-semibold`, `font-bold`)

### Liquid Glass & Surface System (`bilalgursen/liquid-glass`)
- **Verbatim Engine**: Real WebGL2 refractive controls live in `frontend/src/components/liquid-glass/` (installed via `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/<item>.json`). **NEVER edit files inside `components/liquid-glass/`**; customize strictly via documented props, `className`, and `--glass-tint`.
- **Global Surface & Backdrop**: Root app wraps in `<GlassSurfaceProvider surface="hybrid">` with a real-DOM `<AmbientBackdrop />` (gradient orbs + architectural grid) so WebGL2 glass controls refract real DOM color & geometry.
- **Glass on Controls, Clean Panels**:
  - Use Liquid Glass components for controls (`GlassButton`, `GlassActionButton`, `GlassButtonGroup`, `GlassTabs`, `GlassTabBar`, `GlassSelect`, `GlassDropdownMenu`, `GlassInput`, `GlassDialog`, `GlassAccordion`, `GlassToaster`, `GlassBadge`, `RangeSlider`, `Switch`).
  - Keep large layout boxes and feed cards as clean translucent panels (`glass-shell` / `glass-subpane`); reserve `GlassCard` for compact spotlight/KPI widgets.
  - Maintain uniform row heights (`40px` = `md`, `48px` = `lg` / `GlassSelect`) and at least `gap-2` (`8px`) between separate glass buttons.
- **Rounded Corners**: 
  - Standard containers: `rounded-2xl` or `rounded-3xl`
  - Floating badges & icon chips: `rounded-full`

### Color Palette
- **Primary / Action**: Cyan (`text-cyan-500`, `bg-cyan-500`, `hover:bg-cyan-400`, `border-cyan-500/30`)
- **Sila Answering / Typing State**: Amber (`text-amber-500`, `bg-amber-500/10`, `border-amber-500/30`)
- **Reactions**:
  - Heart (Love): `text-red-500` / `fill-red-500`
  - Haha: `text-amber-500`
  - Think: `text-indigo-400`
  - Wow: `text-cyan-500`
  - Fire: `text-orange-500`

---

## 3. Motion & Audio Feedback Guidelines

### Motion & Modal Guidelines
- **Center Dialog Modals** (`BuyMeCoffeeModal`, `ThankYouModal`, `DeleteConfirmModal`, `NotifySheetModal`):
  - Use Apple HIG **`GlassDialog`** (`@/components/liquid-glass/glass-dialog`) with `GlassDialogTitle`, `GlassDialogDescription`, and `GlassDialogFooter` (Cancel first, main action `variant="solid"` last; `alert` prop for irreversible confirmations).
  - Never add custom padding/corners to `GlassDialogContent`, and do **NOT** render top-right close icons.
- **Notifications**: Mount `<GlassToaster />` once at app root and fire notifications via `toast` from `@/components/liquid-glass/glass-toast`.
- **Bottom Sheet Modals** (`ShareModal`, `CommentModal`):
  - Slide up from bottom with top drag handle indicator, pairing `GlassInput` and `GlassButton` controls inside.

### Sound Synthesizer (`utils/soundEffects.js`)
All sound effects are synthesized dynamically via Web Audio API:
- `sounds.playPop(freq)`: Crisp, bubbly emoji reaction pop.
- `sounds.playUnreact()`: Warm descending de-activation tone when removing a reaction.
- `sounds.playHoverTick(freq)`: Micro tick when swiping across emoji options on mobile.
- `sounds.playSparkle()`: Harmonic shimmering sparkle when liking Sila's answer.
- `sounds.playSuccess()`: Uplifting 4-note chord when submitting questions/comments.
- `sounds.playClick()`: Subtle tab or filter switch click.

### Reaction & Burst Mechanics
- Use `<ReactionButton />` (`components/ReactionButton.jsx`) for all reaction interactions (questions, answers, comments).
- When reacting $\rightarrow$ trigger `triggerEmojiBurst(x, y, emoji)` + `sounds.playPop()`.
- When unreacting $\rightarrow$ play `sounds.playUnreact()` and **NEVER** trigger `triggerEmojiBurst` (keep unreact clean with zero particles).

---

## 4. Mobile & Touch Guidelines
- **Swipe-to-Select**: Always support smooth finger swiping on mobile using geometric proximity detection.
- **Ghost Click Prevention**: Avoid synthetic click double-firing on mobile touch endpoints.
- **Viewport Bounds**: Clamp floating popups and dropdowns so they never overflow off small mobile screens.

---

## 5. Security Invariants: Zero Hardcoded Sensitive Values

Agents and contributors must strictly enforce:
- **Never commit production URLs**: Base URLs (Render, Vercel, Supabase, Neon) must NEVER be hardcoded into `.js`, `.jsx`, `.ts`, `.tsx`, `.json`, or `.yaml` files. All API endpoints must resolve strictly from environment variables (`VITE_API_URL`, `CLIENT_URL`, `DATABASE_URL`).
- **Never commit personal emails or identities**: Personal emails must NEVER appear as default values, string fallbacks (`|| "..."`), UI placeholders, example text, or in SQL migration scripts. Always use generic placeholders like `admin@example.com` or `"Enter registered admin email..."`.
- **Zero Fallback Secrets**: Secrets, tokens, and credentials (e.g. `JWT_SECRET`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`) must NEVER have hardcoded fallback strings. If missing, fail fast with a clear startup error.
- **Deployment Manifests**: In `render.yaml`, use `sync: false` for all secrets and variables so they are supplied via the dashboard, never checked into version control. In `vercel.json`, keep rewrites generic.
