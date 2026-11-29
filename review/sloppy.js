// Copyright (c) 2026 SolveLang Recipes Proof
// SPDX-License-Identifier: MIT

// TODO: remove before shipping
export function messy(a, b) {
  console.log("debug", a);
  debugger;
  if (a == b) return 1;
  try { risky(); } catch (err) {}
  try {
    other();
  } catch {
  }
  return 0;
}
