# Button

Pill-shaped actions. **Primary** (brand fill + colored glow) appears at most once per view, for the one thing the screen is for. **Secondary** for the alternative path ("Download app" next to "Start for free"), **ghost** for low-stakes actions in navs and toolbars.

- Classes: `lk-btn` + `lk-btn-primary | lk-btn-secondary | lk-btn-ghost`, sizes `lk-btn-sm` (36px) · default (44px) · `lk-btn-lg` (52px, landing CTAs).
- Press feedback: scales to 0.96 with `--ease-spring`. On mobile pair with a light haptic (Expo `Haptics.impactAsync(Light)`).
- Copy: verb first, 1–3 words, sentence case. "Start for free", not "Click here to get started".
- Touch target ≥ 44px. Never put two primaries side by side.
