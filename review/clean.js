// Copyright (c) 2026 SolveLang Recipes Proof
// SPDX-License-Identifier: MIT

export function ok(value) {
  if (value === null) return 0;
  try {
    return JSON.parse(value);
  } catch {
    return -1;
  }
}
