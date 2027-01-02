/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import { component$, useContextProvider, useSignal } from "@qwik.dev/core";

// Google Sans (@fontsource-variable) provides the @font-face declarations
// for the `velluto-main-font` / `velluto-support-font` theme classes; the
// application entry point owns the text font, components own the icon font.
import "@fontsource-variable/google-sans";

import { ShapeContext, Shape } from "../contexts/shape-context/shape-context";

export default component$(() => {
  // The shape context drives both the button container shape and the
  // Material Symbols font variant used for the leading icon.
  const shape = useSignal<Shape>("rounded");
  useContextProvider(ShapeContext, shape);

  return <></>;
});
