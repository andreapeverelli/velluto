/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import { component$, useContext, useSignal, $, type QRL } from "@qwik.dev/core";

import "@fontsource-variable/material-symbols-rounded";
import "@fontsource-variable/material-symbols-outlined";
import "@fontsource-variable/material-symbols-sharp";

import { ShapeContext } from "../../../contexts/shape-context/shape-context";

/**
 * The five M3 Expressive button sizes.
 *
 * Metrics follow the Material 3 Expressive common button specification:
 * https://m3.material.io/components/buttons/specs
 */
export type FilledButtonSize =
  "xsmall" | "small" | "medium" | "large" | "xlarge";

export interface FilledButtonProps {
  /**
   * The button label. Also provides the accessible name of the button,
   * so it must not be empty.
   */
  label: string;
  /**
   * Optional leading icon, expressed as a Material Symbols ligature name
   * (e.g. `"login"`). The icon font variant follows the active
   * {@link ShapeContext} shape.
   */
  leading_icon?: string | null;
  /**
   * The button size. Defaults to `"small"`, the M3 default size.
   */
  size?: FilledButtonSize;
  /**
   * Renders the button in the disabled state: the native `disabled`
   * attribute is applied, so the button is not focusable and does not
   * emit click events.
   */
  disabled?: boolean;
  /**
   * The button submit behavior when nested inside a `<form>`.
   * Defaults to `"button"` so buttons never submit forms by accident.
   */
  type?: "button" | "submit" | "reset";
  /**
   * Click handler. Receives the native `MouseEvent` as first argument.
   */
  onClick?: QRL<(event: MouseEvent) => void> | null;
}

/** Per-size metrics of the M3 Expressive common button. */
interface SizeMetrics {
  /** Container height. */
  height: string;
  /** Horizontal content padding. */
  padding: string;
  /** Space between the leading icon and the label. */
  gap: string;
  /** Icon font size. */
  icon: string;
  /** Label typography role. */
  label: string;
  /** Label font-family class (Google Sans role of the type role). */
  font: string;
  /** Corner radius of the square shape at rest. */
  square_radius: string;
  /** Corner radius of the shape morph while pressed. */
  pressed_radius: string;
}

/**
 * Size metrics table, transcribed from the M3 Expressive common button
 * token sets (`md.comp.button.{xsmall,small,medium,large,xlarge}` and
 * `ButtonDefaults`):
 *
 * | size   | height | icon | label          | font               | padding | icon–label space | square radius | pressed radius |
 * |--------|--------|------|----------------|--------------------|---------|------------------|---------------|----------------|
 * | xsmall | 32     | 20   | label-large    | support (Label)    | 12      | 4                | 12            | 8              |
 * | small  | 40     | 20   | label-large    | support (Label)    | 16      | 8                | 12            | 8              |
 * | medium | 56     | 24   | title-medium   | main (Title)       | 24      | 8                | 16            | 12             |
 * | large  | 96     | 32   | headline-small | main (Headline)    | 48      | 12               | 28            | 16             |
 * | xlarge | 136    | 40   | headline-large | main (Headline)    | 64      | 16               | 28            | 16             |
 *
 * The label font role follows the M3 type-role split: Display/Headline/Title
 * roles use `velluto-main-font`, Body/Label roles use
 * `velluto-support-font` (both currently reference Google Sans).
 *
 * Every class string is written as a complete literal so the Tailwind
 * scanner can detect it.
 */
const SIZE_METRICS: Record<FilledButtonSize, SizeMetrics> = {
  xsmall: {
    height: "vel:h-[32px]",
    padding: "vel:px-[12px]",
    gap: "vel:gap-[4px]",
    icon: "vel:text-[20px]",
    label: "vel:label-large",
    font: "velluto-support-font",
    square_radius: "vel:rounded-[12px]",
    pressed_radius: "vel:enabled:active:rounded-[8px]",
  },
  small: {
    height: "vel:h-[40px]",
    padding: "vel:px-[16px]",
    gap: "vel:gap-[8px]",
    icon: "vel:text-[20px]",
    label: "vel:label-large",
    font: "velluto-support-font",
    square_radius: "vel:rounded-[12px]",
    pressed_radius: "vel:enabled:active:rounded-[8px]",
  },
  medium: {
    height: "vel:h-[56px]",
    padding: "vel:px-[24px]",
    gap: "vel:gap-[8px]",
    icon: "vel:text-[24px]",
    label: "vel:title-medium",
    font: "velluto-main-font",
    square_radius: "vel:rounded-[16px]",
    pressed_radius: "vel:enabled:active:rounded-[12px]",
  },
  large: {
    height: "vel:h-[96px]",
    padding: "vel:px-[48px]",
    gap: "vel:gap-[12px]",
    icon: "vel:text-[32px]",
    label: "vel:headline-small",
    font: "velluto-main-font",
    square_radius: "vel:rounded-[28px]",
    pressed_radius: "vel:enabled:active:rounded-[16px]",
  },
  xlarge: {
    height: "vel:h-[136px]",
    padding: "vel:px-[64px]",
    gap: "vel:gap-[16px]",
    icon: "vel:text-[40px]",
    label: "vel:headline-large",
    font: "velluto-main-font",
    square_radius: "vel:rounded-[28px]",
    pressed_radius: "vel:enabled:active:rounded-[16px]",
  },
};

/**
 * Base classes shared by every size.
 *
 * Color and state-layer tokens (provided by the Velluto theme):
 * - rest: `vel:bg-primary` container with `vel:text-on-primary` content
 * - hovered: `vel:bg-primary--on-primary--008` (M3 hover state layer, 8%)
 * - focused: `vel:bg-primary--on-primary--010` (M3 focus state layer, 10%)
 * - pressed: `vel:bg-primary--on-primary--010` (M3 pressed state layer, 10%)
 * - disabled: `vel:bg-on-surface/10` container, `vel:text-on-surface/38` content
 *
 * Focus and pressed indicator (M3 `md.sys.state.focus-indicator`):
 * **secondary** color, 3px wide, 2px offset. The focus ring is drawn on
 * `:focus-visible` (keyboard focus); the same ring is also drawn while the
 * button is pressed (`:active`), so a press always gives visible feedback.
 *
 * Press animation: the M3 Expressive button morphs its corner radius between
 * the resting shape and the pressed shape (`md.comp.button.pressed.container.shape`)
 * with a spring (`md.comp.button.pressed.container.corner-size.motion.spring`,
 * fast spatial: damping 0.6, stiffness 800). The shape morph is animated with
 * the Velluto motion utility `vel:animate-expressive-fast-spatial-*`, the CSS
 * approximation of that spring (350ms, cubic-bezier(0.42, 1.67, 0.21, 0.9)),
 * and disabled under `prefers-reduced-motion`.
 *
 * The interactive area is guaranteed to be at least 48×48px through an
 * invisible `::after` pseudo-element (see the `vel:after:*` classes):
 * every clickable element must expose a minimal 48×48px target.
 */
const BASE_CLASSES =
  "vel:inline-flex vel:items-center vel:justify-center vel:relative " +
  "vel:cursor-pointer vel:bg-primary vel:text-on-primary " +
  "vel:enabled:hover:bg-primary--on-primary--008 " +
  "vel:focus-visible:bg-primary--on-primary--010 " +
  "vel:enabled:active:bg-primary--on-primary--010 " +
  "vel:focus-visible:outline-[3px] vel:focus-visible:outline-offset-2 " +
  "vel:focus-visible:outline-secondary " +
  "vel:enabled:active:outline-[3px] vel:enabled:active:outline-offset-2 " +
  "vel:enabled:active:outline-secondary " +
  "vel:disabled:bg-on-surface/10 vel:disabled:text-on-surface/38 " +
  "vel:disabled:cursor-default " +
  "vel:animate-expressive-fast-spatial-[border-radius] " +
  "vel:motion-reduce:transition-none " +
  "vel:after:absolute vel:after:left-1/2 vel:after:top-1/2 " +
  "vel:after:-translate-x-1/2 vel:after:-translate-y-1/2 " +
  "vel:after:h-[48px] vel:after:w-full vel:after:min-w-[48px] " +
  "vel:after:content-['']";

/**
 * A Material You (M3 Expressive) filled button: the highest-emphasis
 * common button style, used for the primary action of a screen or
 * section.
 *
 * Design reference:
 * https://github.com/material-components/material-components-android/blob/master/docs/components/CommonButton.md
 *
 * The container shape follows the active {@link ShapeContext}:
 * - `"rounded"` / `"outlined"`: fully rounded (pill) button
 * - `"sharp"`: square button, corners per size
 *
 * All interaction states (hover, focus, pressed, disabled) are implemented
 * with native CSS pseudo-classes, so the component stays fully functional
 * before hydration and ships no stateful JavaScript of its own.
 */
export const FilledButton = component$<FilledButtonProps>(
  ({
    label,
    leading_icon = null,
    size = "small",
    disabled = false,
    type = "button",
    onClick = null,
  }) => {
    const metrics = SIZE_METRICS[size];

    // The shape context drives the container shape and the icon font
    // variant. Falls back to the M3 default (rounded) when no provider
    // is present, so the component composes anywhere.
    const shape = useContext(
      ShapeContext,
      useSignal<"rounded" | "outlined" | "sharp">("rounded"),
    );
    const shape_variant = shape.value;

    // Only the icon changes when the shape context is "outlined"; the
    // container stays rounded for both "rounded" and "outlined".
    const container_radius =
      shape_variant === "sharp" ? metrics.square_radius : "vel:rounded-full";

    const handleClick = $((event: MouseEvent) => {
      onClick?.(event);
    });

    const icon = leading_icon ? (
      <span
        class={`material-symbols-${shape_variant} ${metrics.icon} vel:leading-none vel:shrink-0`}
        aria-hidden="true"
      >
        {leading_icon}
      </span>
    ) : null;

    return (
      <button
        type={type}
        disabled={disabled}
        class={`${BASE_CLASSES} ${metrics.height} ${metrics.padding} ${metrics.gap} ${metrics.label} ${metrics.font} ${container_radius} ${metrics.pressed_radius}`}
        onClick$={handleClick}
      >
        {icon}
        <span>{label}</span>
      </button>
    );
  },
);
