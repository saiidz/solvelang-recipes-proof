// Copyright (c) 2026 SolveLang Recipes Proof
// SPDX-License-Identifier: MIT

export async function load(db, id) {
  const rows = await db.query("SELECT * FROM t WHERE id = ?", [id]);
  const url = "https://api.example.com/v1";
  const local = "http://localhost:3000/health";
  const token = crypto.randomUUID();
  return { rows, url, local, token };
}
