/*
 * Copyright (c) 2026 Andrea Peverelli
 * https://github.com/andreapeverelli/velluto
 *
 * SPDX-License-Identifier: LGPL-3.0-only
 */

import {
  component$,
  useContextProvider,
  useSignal,
  $,
  type JSXOutput,
} from "@qwik.dev/core";
import { createDOM } from "@qwik.dev/core/testing";
import { expect, test } from "vitest";

import { ShapeContext } from "../../../contexts/shape-context/shape-context";
import { FilledButton, type FilledButtonSize } from "./filled-button";

type Shape = "rounded" | "outlined" | "sharp";

/** Renders a FilledButton inside a ShapeContext provider. */
const ShapeHarness = component$<{ shape: Shape }>(({ shape }) => {
  useContextProvider(ShapeContext, useSignal(shape));

  return <FilledButton label="Login" leading_icon="login" size="small" />;
});

/** Renders a single JSX tree in a fresh DOM environment. */
async function renderOnce(jsx: JSXOutput) {
  const dom = await createDOM();
  await dom.render(jsx);
  return dom;
}

test("[FilledButton]: Should render the label", async () => {
  const { screen } = await renderOnce(<FilledButton label="Login" />);

  const button = screen.querySelector("button");
  expect(button).not.toBeNull();
  expect(button?.textContent).toBe("Login");
});

test("[FilledButton]: Should render as an enabled button by default", async () => {
  const { screen } = await renderOnce(<FilledButton label="Login" />);

  const button = screen.querySelector("button");
  expect(button?.hasAttribute("disabled")).toBe(false);
  expect(button?.getAttribute("type")).toBe("button");
});

test("[FilledButton]: Should apply the requested type for form composition", async () => {
  {
    const { screen } = await renderOnce(
      <FilledButton label="Save" type="submit" />,
    );
    expect(screen.querySelector("button")?.getAttribute("type")).toBe("submit");
  }
  {
    const { screen } = await renderOnce(
      <FilledButton label="Reset" type="reset" />,
    );
    expect(screen.querySelector("button")?.getAttribute("type")).toBe("reset");
  }
});

test("[FilledButton]: Should not render an icon when leading_icon is not provided", async () => {
  {
    const { screen } = await renderOnce(<FilledButton label="Login" />);
    expect(screen.querySelector("button")?.textContent).toBe("Login");
    expect(screen.querySelector("[class*='material-symbols-']")).toBeFalsy();
  }
  {
    const { screen } = await renderOnce(
      <FilledButton label="Login" leading_icon={null} />,
    );
    expect(screen.querySelector("button")?.textContent).toBe("Login");
    expect(screen.querySelector("[class*='material-symbols-']")).toBeFalsy();
  }
  {
    const { screen } = await renderOnce(
      <FilledButton label="Login" leading_icon="" />,
    );
    expect(screen.querySelector("button")?.textContent).toBe("Login");
    expect(screen.querySelector("[class*='material-symbols-']")).toBeFalsy();
  }
});

test("[FilledButton]: Should render the leading icon with the rounded symbol font", async () => {
  const { screen } = await renderOnce(<ShapeHarness shape="rounded" />);

  const icon = screen.querySelector("[class*='material-symbols-']");
  expect(icon).not.toBeNull();
  expect(icon?.getAttribute("class")).toContain("material-symbols-rounded");
  expect(icon?.getAttribute("aria-hidden")).toBe("true");
  expect(icon?.textContent).toBe("login");
});

test("[FilledButton]: Should render the leading icon with the outlined symbol font", async () => {
  const { screen } = await renderOnce(<ShapeHarness shape="outlined" />);

  const icon = screen.querySelector("[class*='material-symbols-']");
  expect(icon?.getAttribute("class")).toContain("material-symbols-outlined");
  expect(icon?.getAttribute("aria-hidden")).toBe("true");
});

test("[FilledButton]: Should render the leading icon with the sharp symbol font", async () => {
  const { screen } = await renderOnce(<ShapeHarness shape="sharp" />);

  const icon = screen.querySelector("[class*='material-symbols-']");
  expect(icon?.getAttribute("class")).toContain("material-symbols-sharp");
  expect(icon?.getAttribute("aria-hidden")).toBe("true");
});

test("[FilledButton]: Should use a pill shape for the rounded and outlined shapes", async () => {
  {
    const { screen } = await renderOnce(<ShapeHarness shape="rounded" />);
    expect(screen.querySelector("button")?.getAttribute("class")).toContain(
      "vel:rounded-full",
    );
  }
  {
    const { screen } = await renderOnce(<ShapeHarness shape="outlined" />);
    expect(screen.querySelector("button")?.getAttribute("class")).toContain(
      "vel:rounded-full",
    );
  }
});

test("[FilledButton]: Should use the square shape corners for the sharp shape", async () => {
  const { screen } = await renderOnce(<ShapeHarness shape="sharp" />);

  // Small size: square resting corner is 12dp, pressed morph is 8dp.
  const classes = screen.querySelector("button")?.getAttribute("class") ?? "";
  expect(classes).toContain("vel:rounded-[12px]");
  expect(classes).toContain("vel:enabled:active:rounded-[8px]");
});

test("[FilledButton]: Should apply the M3 size metrics for every size", async () => {
  const expected: Record<FilledButtonSize, [string, string, string, string]> = {
    // [height, icon font size, label typography, label font role]
    xsmall: [
      "vel:h-[32px]",
      "vel:text-[20px]",
      "vel:label-large",
      "velluto-support-font",
    ],
    small: [
      "vel:h-[40px]",
      "vel:text-[20px]",
      "vel:label-large",
      "velluto-support-font",
    ],
    medium: [
      "vel:h-[56px]",
      "vel:text-[24px]",
      "vel:title-medium",
      "velluto-main-font",
    ],
    large: [
      "vel:h-[96px]",
      "vel:text-[32px]",
      "vel:headline-small",
      "velluto-main-font",
    ],
    xlarge: [
      "vel:h-[136px]",
      "vel:text-[40px]",
      "vel:headline-large",
      "velluto-main-font",
    ],
  };

  const entries = Object.entries(expected) as Array<
    [FilledButtonSize, [string, string, string, string]]
  >;

  for (const [size, [height, icon, label, font]] of entries) {
    const { screen } = await renderOnce(
      <FilledButton label="Login" leading_icon="login" size={size} />,
    );

    const buttonClasses =
      screen.querySelector("button")?.getAttribute("class") ?? "";
    expect(buttonClasses).toContain(height);
    expect(buttonClasses).toContain(label);
    expect(buttonClasses).toContain(font);

    // The icon font size lives on the icon span, not on the button.
    const iconClasses =
      screen
        .querySelector("[class*='material-symbols-']")
        ?.getAttribute("class") ?? "";
    expect(iconClasses).toContain(icon);
  }
});

test("[FilledButton]: Should animate the shape morph while pressed", async () => {
  const { screen } = await renderOnce(<FilledButton label="Login" />);

  const classes = screen.querySelector("button")?.getAttribute("class") ?? "";
  // The M3 pressed shape morph uses the fast spatial spring
  // (md.comp.button.pressed.container.corner-size.motion.spring), approximated
  // by the Velluto motion utility; it is disabled under reduced motion.
  expect(classes).toContain(
    "vel:animate-expressive-fast-spatial-[border-radius]",
  );
  expect(classes).toContain("vel:motion-reduce:transition-none");
});

test("[FilledButton]: Should draw the focus ring while pressed", async () => {
  const { screen } = await renderOnce(<FilledButton label="Login" />);

  const classes = screen.querySelector("button")?.getAttribute("class") ?? "";
  // The same M3 focus indicator (secondary, 3px, 2px offset) is drawn on
  // :active as well, so a press always gives visible feedback.
  expect(classes).toContain("vel:enabled:active:outline-[3px]");
  expect(classes).toContain("vel:enabled:active:outline-offset-2");
  expect(classes).toContain("vel:enabled:active:outline-secondary");
});

test("[FilledButton]: Should guarantee a 48x48px minimum interactive area", async () => {
  const { screen } = await renderOnce(
    <FilledButton label="Login" size="xsmall" />,
  );

  const classes = screen.querySelector("button")?.getAttribute("class") ?? "";
  // The invisible ::after pseudo-element expands the hit area to at least
  // 48x48px for every size.
  expect(classes).toContain("vel:after:h-[48px]");
  expect(classes).toContain("vel:after:min-w-[48px]");
  expect(classes).toContain("vel:after:content-['']");
});

test("[FilledButton]: Should fire onClick when clicked", async () => {
  // The Qwik optimizer captures lexically referenced variables by value at
  // the `$()` call site, so a primitive counter would be snapshotted and
  // never observe the increment. An object is captured by reference.
  const counter = { clicks: 0 };
  const handleClick = $(() => {
    counter.clicks += 1;
  });

  const { screen, userEvent } = await renderOnce(
    <FilledButton label="Login" onClick={handleClick} />,
  );

  expect(counter.clicks).toBe(0);
  await userEvent("button", "click");
  expect(counter.clicks).toBe(1);
});

test("[FilledButton]: Should render the disabled state natively", async () => {
  const counter = { clicks: 0 };
  const handleClick = $(() => {
    counter.clicks += 1;
  });

  const { screen } = await renderOnce(
    <FilledButton label="Login" disabled onClick={handleClick} />,
  );

  // The component relies on the native `disabled` attribute: browsers do
  // not fire click events on disabled form controls, so the handler can
  // never be invoked by user interaction. (Qwik's test `trigger` helper
  // invokes the Qwik handler directly and therefore bypasses the native
  // suppression, which is why this test asserts the attribute itself.)
  const button = screen.querySelector("button");
  expect(button?.hasAttribute("disabled")).toBe(true);
  expect((button as HTMLButtonElement)?.disabled).toBe(true);
});

test("[FilledButton]: Should fall back to the rounded shape without a ShapeContext provider", async () => {
  const { screen } = await renderOnce(
    <FilledButton label="Login" leading_icon="login" />,
  );

  const icon = screen.querySelector("[class*='material-symbols-']");
  expect(icon?.getAttribute("class")).toContain("material-symbols-rounded");
  expect(screen.querySelector("button")?.getAttribute("class")).toContain(
    "vel:rounded-full",
  );
});
