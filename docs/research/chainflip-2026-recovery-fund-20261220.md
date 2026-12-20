# Chainflip 2026 vault exploit — December 10–16 follow-up (2026-12-20 review)

Sources reviewed, all first-party, primary and Tier 1:

- Chainflip, "Swap.chainflip.io Is Back, Powered by SwapKit", 2026-12-10,
  https://chainflip.io/blog/swap-chainflip-io-is-back-powered-by-swapkit
- Chainflip, "Introducing the Chainflip Recovery Fund", 2026-12-15,
  https://chainflip.io/blog/introducing-the-chainflip-recovery-fund
- Chainflip backend release 2.3.11, 2026-12-16,
  https://github.com/chainflip-io/chainflip-backend/releases/tag/2.3.11
- The recovery page at https://chainflip.io/recovery, read on 2026-12-20, which
  still said claims are not open yet and that the fund site opens in January.

Recorded as events `bir_ev_000293`–`bir_ev_000295` on incident `bir_inc_000066`
with evidence `bir_src_000475`–`bir_src_000477`. The September Tron incident
(`bir_inc_000067`) is a separate case and was not touched.

## What is not recorded, and why

Secondary reporting on 2026-12-18 quoted an official X update saying all seven
chains were back online, deposits and withdrawals were live again, and liquidity
providers were the next stage. That post could not be read directly in this
environment, the official blog still ends at the December 15 recovery post, and
the recovery page still lists relaunch as the next step. Unarchived risky-host
URLs are at their ceiling of 16 and are not used for new evidence, so the
restart is not recorded as done on secondary reporting alone. The release notes
prove what 2.3.11 contains; they do not prove the runtime upgrade took effect or
that native swaps resumed, and the December 18 reports themselves note that
native swapping was not confirmed. Restart status therefore stays `paused`,
with the open question named in the incident record rather than filled in.

The $12.3M in the recovery post is completed user-loss accounting. The incident
keeps the original about $12.6M valuation of the assets taken, because the two
figures measure different things.

Counts after this change: bridges 85, incidents 70, events 295, evidence 476.
