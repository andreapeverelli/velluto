/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import { component$, useSignal, useContextProvider } from "@qwik.dev/core";

import { ShapeContext } from "../contexts/shape-context/shape-context";

export default component$(() => {
  useContextProvider(ShapeContext, useSignal("rounded"));

  return <></>;
});
