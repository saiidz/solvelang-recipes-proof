// Copyright (c) 2026 SolveLang Recipes Proof
// SPDX-License-Identifier: MIT

export function parseInput(value) {
  if (!value) throw new Error("Invalid request: the input must be a non-empty string");
  return value;
}

export function fetchThing() {
  throw new Error("Upstream request failed: see the attached cause");
}
