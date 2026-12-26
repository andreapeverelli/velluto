# FilledButton

A Material You (M3 Expressive) **filled button**: the highest-emphasis common
button style, used for the primary action of a screen or section.

- Design reference:
  [material-components-android `CommonButton.md`](https://github.com/material-components/material-components-android/blob/master/docs/components/CommonButton.md)
  and the [M3 button specs](https://m3.material.io/components/buttons/specs).
- Built with Qwik; all interaction states are native CSS pseudo-classes, so the
  component is fully functional before hydration and ships no stateful
  JavaScript of its own.

## Import

```tsx
import { FilledButton, type FilledButtonProps } from "@andreapeverelli/velluto";
```

## Usage

```tsx
import { $, component$, useContextProvider, useSignal } from "@qwik.dev/core";
import { ShapeContext } from "@andreapeverelli/velluto";
import { FilledButton } from "@andreapeverelli/velluto";

export default component$(() => {
  // Optional: the shape context drives the container shape and the Material
  // Symbols font variant. Without a provider the button falls back to the M3
  // default (rounded).
  useContextProvider(
    ShapeContext,
    useSignal<"rounded" | "outlined" | "sharp">("rounded"),
  );

  const handleClick = $(() => {
    console.log("clicked");
  });

  return (
    <FilledButton label="Login" leading_icon="login" onClick={handleClick} />
  );
});
```

## Props

| Prop           | Type                                                     | Default    | Description                                                                                 |
| -------------- | -------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `label`        | `string`                                                 | —          | The button label. Also provides the accessible name, so it must not be empty.               |
| `leading_icon` | `string \| null`                                         | `null`     | Optional leading Material Symbols ligature name (e.g. `"login"`).                           |
| `size`         | `"xsmall" \| "small" \| "medium" \| "large" \| "xlarge"` | `"small"`  | The M3 Expressive size. `"small"` is the M3 default.                                        |
| `disabled`     | `boolean`                                                | `false`    | Applies the native `disabled` attribute: not focusable, no click events.                    |
| `type`         | `"button" \| "submit" \| "reset"`                        | `"button"` | Button behavior inside a `<form>`. Defaults to `"button"` so it never submits accidentally. |
| `onClick`      | `QRL<(event: MouseEvent) => void> \| null`               | `null`     | Click handler; receives the native `MouseEvent` as first argument.                          |

## Sizes

Metrics transcribed from the M3 Expressive common button token sets
(`md.comp.button.{xsmall,small,medium,large,xlarge}` and `ButtonDefaults`):

| Size   | Height | Icon | Label typography | Horizontal padding | Icon–label space | Square corners | Pressed corners |
| ------ | ------ | ---- | ---------------- | ------------------ | ---------------- | -------------- | --------------- |
| xsmall | 32px   | 20px | `label-large`    | 12px               | 4px              | 12px           | 8px             |
| small  | 40px   | 20px | `label-large`    | 16px               | 8px              | 12px           | 8px             |
| medium | 56px   | 24px | `title-medium`   | 24px               | 8px              | 16px           | 12px            |
| large  | 96px   | 32px | `headline-small` | 48px               | 12px             | 28px           | 16px            |
| xlarge | 136px  | 40px | `headline-large` | 64px               | 16px             | 28px           | 16px            |

The `"small"` size uses the M3 Expressive recommended 16px horizontal padding
(the 24px padding is deprecated).

Each size also carries the font role of its label typography, following the M3
type-role split: Display/Headline/Title roles use `velluto-main-font`,
Body/Label roles use `velluto-support-font` (both classes currently reference
Google Sans; see `src/theme/fonts-theme.css`).

| Size   | Label typography | Font role class        |
| ------ | ---------------- | ---------------------- |
| xsmall | `label-large`    | `velluto-support-font` |
| small  | `label-large`    | `velluto-support-font` |
| medium | `title-medium`   | `velluto-main-font`    |
| large  | `headline-small` | `velluto-main-font`    |
| xlarge | `headline-large` | `velluto-main-font`    |

## Shapes

The active shape is consumed from `ShapeContext`
(`src/contexts/shape-context/shape-context.ts`):

| Shape context | Container shape                  | Icon font variant           |
| ------------- | -------------------------------- | --------------------------- |
| `"rounded"`   | Fully rounded (pill)             | `material-symbols-rounded`  |
| `"outlined"`  | Fully rounded (pill)             | `material-symbols-outlined` |
| `"sharp"`     | Square (corners per size, above) | `material-symbols-sharp`    |

Only the icon changes when the shape context is `"outlined"`; the container
stays rounded for both `"rounded"` and `"outlined"`, matching the M3
Expressive rule that only the button container has round/square shapes.

While pressed, the container shape morphs to the M3 pressed corner radius
(`vel:enabled:active:rounded-*`), per the Expressive "shape morphs when
pressed" behavior; the morph is animated, see
[Press animation](#press-animation).

## States

Filled button color mapping (M3 filled configuration):

| State    | M3 token                                                | Value                  |
| -------- | ------------------------------------------------------- | ---------------------- |
| Rest     | `md.comp.button.filled.container.color`                 | `primary`              |
| Rest     | `md.comp.button.filled.label-text.color` / `icon.color` | `on-primary`           |
| Hovered  | `md.comp.button.filled.hovered.state-layer.opacity`     | `on-primary` @ **8%**  |
| Focused  | `md.comp.button.filled.focused.state-layer.opacity`     | `on-primary` @ **10%** |
| Pressed  | `md.comp.button.filled.pressed.state-layer.opacity`     | `on-primary` @ **10%** |
| Disabled | `md.comp.button.disabled.container.opacity`             | `on-surface` @ **10%** |
| Disabled | `md.comp.button.disabled.label-text.opacity`            | `on-surface` @ **38%** |

Focus indicator (M3 `md.sys.state.focus-indicator`): **secondary** color,
**3px** thickness, **2px** outer offset, drawn on `:focus-visible`. The same
ring is also drawn while the button is pressed (`:active`), so a press always
gives visible feedback.

Hover/pressed state layers are guarded with `:enabled`, focus uses
`:focus-visible`, and disabled uses the native `:disabled` pseudo-class.

### Press animation

M3 Expressive buttons morph their corner radius between the resting shape and
the pressed shape (`md.comp.button.pressed.container.shape`: 8dp/12dp/16dp per
size) with a spring (`md.comp.button.pressed.container.corner-size.motion.spring`,
fast spatial: damping 0.6, stiffness 800).

The morph is animated with the Velluto motion utility
`vel:animate-expressive-fast-spatial-[border-radius]` — the CSS approximation
of that spring (350ms, `cubic-bezier(0.42, 1.67, 0.21, 0.9)`) — applied to
the base button, so both the press-in and the release-out transitions animate.
It is disabled under `prefers-reduced-motion` (`vel:motion-reduce:transition-none`).

## Touch target

Every clickable element must expose a minimal **48×48px** interactive area.
The `<button>` carries an invisible `::after` pseudo-element
(`vel:after:h-[48px] vel:after:min-w-[48px] …`) that expands the hit area to
at least 48×48px for every size, centered on the button. This mirrors the M3
requirement that extra-small and small buttons have a target size of 48×48dp
or larger.

## Accessibility

- Rendered as a native `<button>`: focusable, keyboard operable (Enter/Space),
  announced with role _button_.
- The accessible name comes from the visible `label` text.
- The leading icon is `aria-hidden="true"` (decorative; the label names the
  button).
- `disabled` uses the native attribute, removing the button from the
  interactive flow.
- Keyboard focus is indicated with the M3 focus indicator ring
  (`:focus-visible`), never on mouse focus.

## Composability

- `type="submit"` / `type="reset"` allow use inside forms.
- `onClick` receives the native `MouseEvent`.
- The component falls back to the `"rounded"` shape when no `ShapeContext`
  provider exists, so it composes anywhere without mandatory providers.
- All state styling is CSS-only: no hydration-required JavaScript for states.

## Theme integration

The component consumes Velluto theme classes, all defined under `src/theme/`
and imported by `src/global.css`:

| Class pattern                                                                     | Source                                                                                                                      |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `vel:label-large`, `vel:title-medium`, `vel:headline-small`, `vel:headline-large` | `theme/typescale-utilities.css` (label typography per size)                                                                 |
| `velluto-main-font`, `velluto-support-font`                                       | `theme/fonts-theme.css` (Google Sans roles)                                                                                 |
| `material-symbols-rounded`, `material-symbols-outlined`, `material-symbols-sharp` | `theme/fonts-theme.css` (font-family); the `@fontsource-variable/material-symbols-*` packages are imported by the component |
| `vel:bg-primary`, `vel:text-on-primary`                                           | `theme/palette-utilities.css` (rest container/content colors)                                                               |
| `vel:bg-on-surface/10`, `vel:text-on-surface/38`                                  | Tailwind opacity modifiers over `theme/palette-utilities.css`                                                               |
| `vel:outline-secondary`                                                           | Focus/pressed indicator color                                                                                               |
| `vel:bg-primary--on-primary--008`, `vel:bg-primary--on-primary--010`              | `theme/palette-utilities.css` (hovered / focused / pressed state layers)                                                    |
| `vel:animate-expressive-fast-spatial-*`, `vel:motion-reduce:*`                    | `theme/motion-utilities.css` (press shape-morph animation)                                                                  |

The Google Sans `@font-face` declarations come from `@fontsource-variable/google-sans`,
imported by the application entry point (`src/routes/index.ts` in the showcase).
Library consumers are responsible for loading a Google Sans (or fallback) font
when they use the `velluto-main-font` / `velluto-support-font` classes.

## Testing

`filled-button.spec.tsx` covers: label rendering, enabled/disabled state,
`type` for form composition, icon rendering per shape context (including
`aria-hidden`), pill vs. square container shapes, per-size metrics including
the label font role, the press shape-morph animation classes, the pressed
focus ring, the 48×48px touch target, `onClick` invocation, and the
`ShapeContext` fallback.

Note: Qwik's test `trigger` helper invokes Qwik handlers directly and does not
emulate the browser's native suppression of click events on disabled controls,
so the disabled test asserts the native attribute instead of dispatching a
click.
