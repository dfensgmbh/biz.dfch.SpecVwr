// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch

// The static list of the doc types (REQ 12682c70-07ab-4469-ad29-2d5c115e2ed3;
// WP-26.1, feat-153). SpecVwr does not ask specmgr for the types.

// The types that SpecVwr shows as rows.
export const SUPPORTED_TYPES: readonly string[] = ["gol", "req", "uc", "dec", "rsk", "tsk", "qa", "prb", "sop", "vcr", "txt", "set", "svg"]
// Known types that SpecVwr reads for the neutral marker (REQ
// 8cc825b6-57c1-4282-9f0b-fc2d6f46982f) but does not show.
export const HIDDEN_TYPES: readonly string[] = ["adr", "feat", "sysrs"]
export const ALL_TYPES: readonly string[] = [...SUPPORTED_TYPES, ...HIDDEN_TYPES]
