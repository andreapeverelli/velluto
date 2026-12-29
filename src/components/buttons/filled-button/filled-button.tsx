/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import {
  $,
  component$,
  useSignal,
  useStore,
  useContext,
  useComputed$,
  type QRL,
} from "@qwik.dev/core";

import "@fontsource-variable/material-symbols-rounded";
import "@fontsource-variable/material-symbols-outlined";
import "@fontsource-variable/material-symbols-sharp";

import { ShapeContext } from "../../../contexts/shape-context/shape-context";

export type FilledButtonSize =
  "xsmall" | "small" | "medium" | "large" | "xlarge";

export interface FilledButtonProps {
  label: string;
  leading_icon?: string | null;
  size?: FilledButtonSize;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: QRL<(event: MouseEvent) => void> | null;
}

interface SizeMetrics {
  height: string;
  padding: string;
  gap: string;
  icon: string;
  label: string;
  font: string;
  rounded_radius: string;
  square_radius: string;
  pressed_radius: string;
}

const SIZE_METRICS: Record<FilledButtonSize, SizeMetrics> = {
  xsmall: {
    height: "vel:h-[32px]",
    padding: "vel:px-[12px]",
    gap: "vel:gap-[4px]",
    icon: "vel:text-[20px]",
    label: "vel:label-large",
    font: "velluto-support-font",
    rounded_radius: "vel:rounded-[16px]",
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
    rounded_radius: "vel:rounded-[20px]",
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
    rounded_radius: "vel:rounded-[28px]",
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
    rounded_radius: "vel:rounded-[48px]",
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
    rounded_radius: "vel:rounded-[68px]",
    square_radius: "vel:rounded-[28px]",
    pressed_radius: "vel:enabled:active:rounded-[16px]",
  },
};

const BASE_CLASSES =
  "vel:inline-flex vel:items-center vel:justify-center vel:relative vel:isolate vel:overflow-hidden " +
  "vel:cursor-pointer vel:bg-primary vel:text-on-primary " +
  "vel:before:absolute vel:before:inset-0 " +
  "vel:before:pointer-events-none " +
  "vel:before:rounded-[inherit] " +
  "vel:before:opacity-0 " +
  "vel:before:content-[''] " +
  "vel:before:w-full " +
  "vel:before:h-full " +
  "vel:enabled:hover:before:bg-on-primary " +
  "vel:enabled:hover:before:opacity-8 " +
  "vel:focus-visible:[&::before]:bg-on-primary " +
  "vel:focus-visible:[&::before]:opacity-10 " +
  "vel:focus-visible:outline-[3px] vel:focus-visible:outline-offset-2 " +
  "vel:focus-visible:outline-secondary " +
  "vel:disabled:opacity-10 vel:disabled:[&>span]:opacity-38" +
  "vel:disabled:cursor-default " +
  "vel:transition-[border-radius_var(--expressive-fast-spatial)] " +
  "vel:motion-reduce:transition-none " +
  "vel:after:absolute vel:after:left-1/2 vel:after:top-1/2 " +
  "vel:after:-translate-x-1/2 vel:after:-translate-y-1/2 " +
  "vel:after:h-[48px] vel:after:w-full vel:after:min-w-[48px] " +
  "vel:after:content-['']";

interface RippleProps {
  span_key: string;
  x: number;
  y: number;
  radius: number;
  status: string;
  remove: QRL<(arg0: string) => void>;
}

const Ripple = component$<RippleProps>(
  ({ span_key, x, y, radius, status, remove }) => {
    const clip_path_ended = useSignal<boolean>(false);
    const animation_state = useComputed$(() => {
      if (status === "fade-out" && clip_path_ended.value === true)
        return "fade-out";

      if (status !== "fade-out") return status;
    });

    const handleTransitionEnd = $((event: TransitionEvent) => {
      if (event.propertyName === "clip-path") {
        clip_path_ended.value = true;
      }

      if (event.propertyName === "opacity") {
        remove(span_key);
      }
    });

    return (
      <span
        key={span_key}
        class={[
          animation_state.value,
          "vel:absolute",
          "vel:content-['']",
          "vel:inset-0",
          "vel:bg-on-primary",
          "vel:opacity-10",
          "vel:transition-[clip-path_var(--animate-expressive-fast-effects),opacity_var(--animate-expressive-fast-effects)]",
          "vel:[clip-path:circle(0_at_var(--x,_50%)_var(--y,_50%))]",
          "vel:[&:is(.animate,.fade-out)]:[clip-path:circle(var(--radius)_at_var(--x)_var(--y))]",
          "vel:[&.fade-out]:opacity-0",
        ]}
        style={{
          "--x": x + "px",
          "--y": y + "px",
          "--radius": radius + "px",
        }}
        onTransitionEnd$={handleTransitionEnd}
      />
    );
  },
);

type RippleStore = {
  key: string;
  x: number;
  y: number;
  radius: number;
  status: string;
};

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

    const shape = useContext(
      ShapeContext,
      useSignal<"rounded" | "outlined" | "sharp">("rounded"),
    );
    const shape_variant = shape.value;

    const container_radius =
      shape_variant === "sharp"
        ? metrics.square_radius
        : metrics.rounded_radius;

    const button_ref = useSignal<HTMLButtonElement>();
    const ripple_states = useStore<Record<string, RippleStore>>({});
    const last_ripple_key = useSignal<string>("");

    const startAnimation = $((event: PointerEvent) => {
      if (event.button !== 0) return;

      const button = button_ref.value as HTMLButtonElement;
      button.setPointerCapture(event.pointerId);

      const rect = button.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const radius = Math.hypot(
        Math.max(x, rect.width - x),
        Math.max(y, rect.height - y),
      );

      const ripple_key = crypto.randomUUID();
      ripple_states[ripple_key] = {
        key: ripple_key,
        x,
        y,
        radius,
        status: "pending",
      };
      last_ripple_key.value = ripple_key;

      requestAnimationFrame(() => {
        ripple_states[ripple_key].status = "animate";
      });
    });

    const handleMouseClickUp = $(() => {
      ripple_states[last_ripple_key.value].status = "fade-out";
    });

    const removeRipple = $((key: string) => {
      delete ripple_states[key];
    });

    const handleClick = $((event: MouseEvent) => {
      onClick?.(event);
    });

    const icon = leading_icon ? (
      <span
        class={[
          `material-symbols-${shape_variant}`,
          metrics.icon,
          "vel:leading-none",
          "vel:shrink-0",
          "z-100",
        ]}
        aria-hidden="true"
      >
        {leading_icon}
      </span>
    ) : null;

    const ripples = Object.values(ripple_states).map((ripple) => {
      return (
        <Ripple
          key={ripple.key}
          span_key={ripple.key}
          x={ripple.x}
          y={ripple.y}
          radius={ripple.radius}
          status={ripple.status}
          remove={removeRipple}
        />
      );
    });

    return (
      <button
        ref={button_ref}
        type={type}
        disabled={disabled}
        class={[
          "vel-filled-button",
          BASE_CLASSES,
          metrics.height,
          metrics.padding,
          metrics.gap,
          metrics.label,
          metrics.font,
          container_radius,
          metrics.pressed_radius,
        ]}
        onClick$={handleClick}
        onPointerDown$={startAnimation}
        onPointerUp$={handleMouseClickUp}
      >
        {icon}
        <span class="z-100">{label}</span>
        {ripples}
      </button>
    );
  },
);
