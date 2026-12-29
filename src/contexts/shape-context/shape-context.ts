/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import { createContextId, type Signal } from "@qwik.dev/core";

export type Shape =
  "rounded" | "outlined" | "sharp";

export const ShapeContext =
  createContextId<Signal<Shape>>("rounded");
