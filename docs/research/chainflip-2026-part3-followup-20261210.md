# Chainflip 2026 vault exploit — Part 3 follow-up (2026-12-10 review)

Source reviewed: Chainflip, "Incident Report: BTC and ETH Vault Exploit (Part 3)",
published 2026-12-07, https://chainflip.io/blog/incident-report-vault-exploit-21-november-2026-part-3
(first-party, primary, Tier 1).

Recorded as event `bir_ev_000290` on incident `bir_inc_000066` with evidence
`bir_src_000469`.

Key points carried into the canonical record:

- Every active validator runs engine 2.3.9 (libzmq 4.3.4), fixing the flaw used
  in the November 21, 2026 exploit; validators migrated to new hardware and
  rotated keys and credentials.
- Engineering items selected for delivery within two weeks of December 7:
  validator connection restrictions, a runtime upgrade reconciling balances
  against vault holdings (full reset of loans, positions and orders),
  dependency review, and a separate encrypted signing process.
- Boost, Stablecoin Strategies and Lending remain disabled at relaunch.
- No relaunch date was given; financial recovery plans were still being
  finalised and left to later reports. The two-week window is therefore not
  recorded as a relaunch date, and restart status stays `paused`.

Counts after this change: bridges 84, incidents 69, events 290, evidence 468.
