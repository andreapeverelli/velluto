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
  useContext,
  useId,
  type QRL,
} from "@qwik.dev/core";

import "@fontsource-variable/material-symbols-rounded";
import "@fontsource-variable/material-symbols-outlined";
import "@fontsource-variable/material-symbols-sharp";

import { ShapeContext } from "../../../contexts/shape-context/shape-context";

interface FilledButtonProps {
  leading_icon?: string | null;
  label: string;
  size?: "xsmall" | "small" | "medium" | "large" | "xlarge";
  onClick?: QRL<() => void> | null;
}

export const FilledButton = component$<FilledButtonProps>(
  ({ leading_icon = null, label = "", size = "medium", onClick = null }) => {
    const shape = useContext(ShapeContext);

    const _leading_icon = leading_icon && (
      <span class={`material-symbols-${shape}`}>{leading_icon}</span>
    );

    const velluto_filled_button_id = useId();
    const pressed = useSignal(false);

    const button_id = useId();

    const handleClick = $(() => {
      pressed.value = true;

      if (onClick) onClick();
    });

    const height = "";
    return (
      <div
        id={velluto_filled_button_id}
        class="vel:flex vel:min-h-48 vel:max-w-256"
      >
        <button
          id={button_id}
          class={`vel:flex vel:flex-row ${height}`}
          type="button"
          onClick$={handleClick}
        >
          {_leading_icon}
          <span>{label}</span>
        </button>
      </div>
    );
  },
);
