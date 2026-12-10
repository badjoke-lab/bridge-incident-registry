# ApeChain 2026 native-yield exploit — registration note (2026-12-11 review)

Registered as bridge `bir_bridge_000085` (apechain-ape-bridge), incident
`bir_inc_000070`, events `bir_ev_000291`–`bir_ev_000292`, evidence
`bir_src_000470`–`bir_src_000474`. Chain reference `apechain` and asset
reference `ape` were added to the reference dictionaries.

Primary, Tier 1 evidence: the Ethereum bridge release transaction
(138,000,000 APE from ApeCoin Staking, December 2, 2026) and the public
geth-apechain fix commit journaling the yield-debt reset in SelfDestruct.
An independent security-firm reconstruction and contemporaneous restart and
refill reporting support the timeline. No social-media URLs are used as
evidence.

Key points carried into the canonical record:

- The bug was in ApeChain native-yield node accounting: a yield delegate's
  debt was reset to zero without a journal entry, so a reverted call restored
  the balance but not the debt. Twenty-eight rounds doubled 1 APE to
  268,435,456 APE in one transaction on December 2, 2026.
- 138,000,000 APE was bridged to Ethereum and the adapter released
  138,000,000 real APE from staking, about $9.87 million. About 132 million
  APE was sold the same day; ApeChain halted about 25 minutes later.
- The patch was tested before restart; ApeChain resumed on December 8, 2026,
  the attacker's remaining on-chain balance was removed, and the operator
  deposited 138,000,000 APE from its treasury into the Ethereum reserve on
  December 9, 2026. The sold funds were not recovered from the attacker, so
  the incident remains unresolved on recovery, and bridge status stays
  `limited` until full route restoration is independently confirmed.

Counts after this change: bridges 85, incidents 70, events 292, evidence 473.
