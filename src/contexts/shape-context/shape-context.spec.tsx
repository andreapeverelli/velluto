/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import {
  component$,
  useContext,
  useContextProvider,
  useSignal,
} from "@qwik.dev/core";
import { createDOM } from "@qwik.dev/core/testing";
import { expect, test } from "vitest";

import { ShapeContext } from "./shape-context";

const ShapeConsumer = component$(() => {
  const shape = useContext(ShapeContext);

  return <span>{shape.value}</span>;
});

interface ShapeProviderProps {
  shape: "rounded" | "outlined" | "sharp";
}

const ShapeProvider = component$<ShapeProviderProps>(({ shape }) => {
  useContextProvider(ShapeContext, useSignal(shape));

  return <ShapeConsumer />;
});

test("[ShapeContext]: Should provide rounded shape context", async () => {
  const { screen, render } = await createDOM();

  await render(<ShapeProvider shape="rounded" />);

  expect(screen.querySelector("span")?.textContent).toBe("rounded");
});

test("[ShapeContext]: Should provide outlined shape context", async () => {
  const { screen, render } = await createDOM();

  await render(<ShapeProvider shape="outlined" />);

  expect(screen.querySelector("span")?.textContent).toBe("outlined");
});
test("[ShapeContext]: Should provide sharp shape context", async () => {
  const { screen, render } = await createDOM();

  await render(<ShapeProvider shape="sharp" />);

  expect(screen.querySelector("span")?.textContent).toBe("sharp");
});
