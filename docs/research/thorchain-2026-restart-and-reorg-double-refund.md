# THORChain 2026 restart tracking and Ethereum reorg double-refund incident

Canonical delta:

- Existing bridge updated: THORChain (`bir_bridge_000010`), status `paused` to `active` after the June 22, 2026 restart and November 2026 trading resumption
- Existing incident updated: May 2026 GG20 TSS vault exploit (`bir_inc_000012`), restart status `paused` to `partially_reopened`; financial recovery remains unresolved
- +1 incident: October 31, 2026 Ethereum reorg double-refund incident (`bir_inc_000069`)
- +4 events: June 22, 2026 restart (`bir_ev_000286`), October 31 pause (`bir_ev_000287`), November 1 funds returned (`bir_ev_000289`), November 3 partial reopening (`bir_ev_000288`)
- +6 evidence records (`bir_src_000463`–`000468`)
- Resulting counts: 84 bridges / 69 incidents / 289 events / 467 evidence

Boundary:

- The June 22, 2026 restart date follows THORChain's official Q2 2026 report; some contemporaneous news dated the public reopening announcement June 23, 2026.
- ADR-028's phased path back to production is complete per official reporting, but the financial recovery from the May 2026 loss remains unresolved, so the May incident stays unresolved.
- The October 31, 2026 incident is an accounting/refund failure triggered by a natural one-block Ethereum reorg, not an established theft: the extra 10 ETH was returned and no USD loss figure is recorded.
- Cosmos Hub, BNB Smart Chain and Solana remained halted at the November 3, 2026 resumption, and official November reporting lists Base trading halted since November 16, 2026; exact per-chain reopening dates are not inferred.
- The November 10, 2026 Rujira FIN contract exploit on the app layer is a separate matter and is not merged into either THORChain incident record.
- Primary evidence is official THORChain blog reporting (tier 1); the 10 ETH return detail is carried by contemporaneous reporting quoting THORChain's November 1, 2026 statement. No unarchived risky-host URLs are added.
