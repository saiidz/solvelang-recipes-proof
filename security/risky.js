// Copyright (c) 2026 SolveLang Recipes Proof
// SPDX-License-Identifier: MIT

import { exec } from "node:child_process";

export function risky(name, dir) {
  const out = eval("1 + 1");
  document.title = name;
  const el = {};
  el.innerHTML = name;
  const token = Math.random().toString(36);
  const api = "http://api.example.com/v1";
  exec("ls " + dir);
  return { out, token, api };
}
