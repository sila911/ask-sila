# UI Design System & Component Rules

Whenever generating or modifying UI components in this repository, strictly adhere to these iOS Liquid Glass + Ask Sila Anything design rules:

1. **Liquid Glass Kit (`components/liquid-glass/`)**:
   - Install components verbatim via `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/<item>.json`.
   - **Never edit files inside `frontend/src/components/liquid-glass/`**. Customize only via documented props, `className`, and `--glass-tint`.
   - Keep `<GlassSurfaceProvider surface="hybrid">` and real-DOM `<AmbientBackdrop />` at the app root so WebGL2 refraction always sees real DOM color and geometry.

2. **Glass on Controls, Clean Panels**:
   - Use WebGL2 Liquid Glass for controls (`GlassButton`, `GlassActionButton`, `GlassButtonGroup`, `GlassTabs`, `GlassTabBar`, `GlassSelect`, `GlassDropdownMenu`, `GlassInput`, `GlassDialog`, `GlassAccordion`, `GlassToaster`, `GlassBadge`, `RangeSlider`, `Switch`).
   - Keep large feed cards and layout panels as clean translucent panels (`glass-shell`, `glass-subpane`). Reserve `GlassCard` for small widgets (e.g., KPI stat cards).
   - Keep uniform row heights (`md` = `40px`, `lg` = `48px` alongside `GlassSelect`) and at least `gap-2` (`8px`) between separate glass buttons.

3. **Typography**:
   - Titles & Headers: Use `"Racing Sans One"` (automatically applied to `h1`-`h6`).
   - Sila Answers & Hand-written responses: Use class `mali-regular` or `mali-medium`.
   - Regular Text: Use `text-slate-800 dark:text-zinc-200 text-sm leading-relaxed`.

4. **Icons & Audio Feedback**:
   - Import UI icons from `iconsax-react` (let `GlassButton` / `GlassButtonGroupItem` size icons automatically; always provide `aria-label` on icon-only controls).
   - Integrate `sounds` from `src/utils/soundEffects.js` on user interactions (`playSuccess`, `playClick`, `playPop`, `playUnreact`, `playSparkle`).

5. **Reactions**:
   - Always reuse `<ReactionButton />` from `src/components/ReactionButton.jsx`.

6. **Modals, Alerts & Toasts**:
   - **Center Dialogs & Alerts** (`BuyMeCoffeeModal`, `ThankYouModal`, `DeleteConfirmModal`, `NotifySheetModal`): Use Apple HIG **`GlassDialog`** (`Cancel` first, `variant="solid"` main action last; `alert` prop for irreversible actions; no custom padding/corners on `GlassDialogContent`; no top-right close `X`).
   - **Toasts**: Dispatch through `toast` from `@/components/liquid-glass/glass-toast` (rendered by the single root `<GlassToaster />`).
   - **Bottom Sheets** (`ShareModal`, `CommentModal`): Slide up from bottom with drag handle, using `GlassInput` and `GlassButton` inside.
