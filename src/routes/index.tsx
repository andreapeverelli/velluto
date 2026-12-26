/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import { $, component$, useContextProvider, useSignal } from "@qwik.dev/core";

// Google Sans (@fontsource-variable) provides the @font-face declarations
// for the `velluto-main-font` / `velluto-support-font` theme classes; the
// application entry point owns the text font, components own the icon font.
import "@fontsource-variable/google-sans";

import { ShapeContext } from "../contexts/shape-context/shape-context";
import { FilledButton } from "../components/buttons/filled-button/filled-button";

type Shape = "rounded" | "outlined" | "sharp";

const SHAPES: Shape[] = ["rounded", "outlined", "sharp"];

const SIZES = ["xsmall", "small", "medium", "large", "xlarge"] as const;

export default component$(() => {
  // The shape context drives both the button container shape and the
  // Material Symbols font variant used for the leading icon.
  const shape = useSignal<Shape>("rounded");
  useContextProvider(ShapeContext, shape);

  // Demonstrates that onClick works and stays reactive after resumption.
  const click_counter = useSignal(0);
  const handle_counted_click = $(() => {
    click_counter.value += 1;
  });

  // One hoisted QRL per shape: the Qwik optimizer only transforms `$()`
  // calls in statement position, not inside JSX attributes.
  const set_rounded = $(() => {
    shape.value = "rounded";
  });
  const set_outlined = $(() => {
    shape.value = "outlined";
  });
  const set_sharp = $(() => {
    shape.value = "sharp";
  });

  const shape_handlers: Record<Shape, typeof set_rounded> = {
    rounded: set_rounded,
    outlined: set_outlined,
    sharp: set_sharp,
  };

  return (
    <main class="vel:mx-auto vel:flex vel:max-w-240 vel:flex-col vel:gap-10 vel:p-8">
      <header class="vel:flex vel:flex-col vel:gap-2">
        <h1 class="vel:text-2xl vel:font-bold">Velluto — FilledButton</h1>
        <p class="vel:max-w-160">
          Material You (M3 Expressive) filled button showcase: five sizes, two
          container shapes, three Material Symbols icon variants, the disabled
          state and a live click counter.
        </p>
      </header>

      <section class="vel:flex vel:flex-col vel:gap-3">
        <h2 class="vel:text-lg vel:font-semibold">Shape (ShapeContext)</h2>
        <div class="vel:flex vel:flex-wrap vel:gap-2">
          {SHAPES.map((next) => (
            <button
              key={next}
              type="button"
              aria-pressed={shape.value === next}
              class="vel:cursor-pointer vel:rounded vel:border vel:px-3 vel:py-1"
              onClick$={shape_handlers[next]}
            >
              {next}
            </button>
          ))}
        </div>
      </section>

      <section class="vel:flex vel:flex-col vel:gap-3">
        <h2 class="vel:text-lg vel:font-semibold">Sizes</h2>
        <div class="vel:flex vel:flex-wrap vel:items-center vel:gap-4">
          {SIZES.map((size) => (
            <FilledButton
              key={size}
              label={size}
              leading_icon="login"
              size={size}
              onClick={handle_counted_click}
            />
          ))}
        </div>
      </section>

      <section class="vel:flex vel:flex-col vel:gap-3">
        <h2 class="vel:text-lg vel:font-semibold">Variants</h2>
        <div class="vel:flex vel:flex-wrap vel:items-center vel:gap-4">
          <FilledButton
            label="Label only"
            size="medium"
            onClick={handle_counted_click}
          />
          <FilledButton label="Disabled" size="small" disabled />
          <FilledButton
            label={`Clicked ${click_counter.value} time${click_counter.value === 1 ? "" : "s"}`}
            size="small"
            leading_icon="favorite"
            onClick={handle_counted_click}
          />
        </div>
      </section>

      <footer class="vel:max-w-160 vel:text-sm vel:opacity-70">
        <p>
          Color, state-layer, typography and motion come from the Velluto theme
          (`src/theme/`). The label font is Google Sans (imported here via
          `@fontsource-variable/google-sans`) and the leading icons use the
          Material Symbols variant that matches the active shape context. Press
          the buttons to see the shape-morph animation and the pressed focus
          ring.
        </p>
      </footer>
    </main>
  );
});
