/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import { createContextId, type Signal } from "@qwik.dev/core";

export const ShapeContext =
  createContextId<Signal<"rounded" | "outlined" | "sharp">>("rounded");
