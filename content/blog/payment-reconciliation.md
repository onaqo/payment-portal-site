---
{
  "slug": "payment-reconciliation",
  "title": "Payment reconciliation: build an exception queue you can close",
  "seoTitle": "Payment reconciliation: resolve unmatched records",
  "description": "Improve payment reconciliation with a practical exception queue, a worked matching example and clear ownership for missing or duplicate records.",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "payment reconciliation",
  "keywords": [
    "payment reconciliation exceptions",
    "settlement report matching",
    "unmatched payment records",
    "duplicate report imports",
    "merchant reconciliation workflow"
  ],
  "coverAlt": "Three navy desk trays sort an illustrative 100-record review into 96 matched records, three timing checks and one mapping check.",
  "takeaways": [
    "Separate transaction matching, payout reconciliation and unresolved exceptions instead of relying on a single total.",
    "Give every exception a reason, owner and evidence-based closing action.",
    "Retain source files and import history so repeated reports do not create duplicate financial records."
  ],
  "faq": [
    {
      "q": "What is payment reconciliation?",
      "a": "Payment reconciliation compares internal payment records with provider reports and relevant bank entries to explain differences. Define the level being reconciled, because matching a transaction is different from confirming a payout."
    },
    {
      "q": "Should payments be matched using amount alone?",
      "a": "No. Use appropriate identifiers together with merchant, currency, event type and amount. Equal amounts can belong to different orders or different stages of a payment."
    },
    {
      "q": "Does an unmatched payment mean money is missing?",
      "a": "Not necessarily. It can reflect timing, a reference mismatch, a missing file or another operational issue. Keep it open until the evidence explains the difference rather than assuming either a loss or a successful match."
    },
    {
      "q": "How can a team avoid duplicate report imports?",
      "a": "Record source identity and processing history, then define how repeat files and corrected versions are handled. Test that repeating an import does not create extra records or inflate totals."
    }
  ],
  "date": "2026-12-09"
}
---

Payment reconciliation compares your internal records with provider reports and relevant bank entries so that differences can be explained. A useful process does more than mark rows as matched: it gives every unresolved item a reason, an owner and a clear action that can close it with evidence.

For a PSP or platform using a [white-label payment gateway](/white-label-gateway), the practical challenge is often the exception queue. Most records may match automatically while a small group repeatedly consumes finance and support time. Those exceptions should be visible without forcing someone to reconstruct the same investigation every morning.

This guide focuses on designing that queue. It separates timing issues, reference problems and repeated imports, using an illustrative example rather than claiming a universal matching rate or accounting treatment.

## What should payment reconciliation compare?

Define the level of reconciliation before choosing a matching rule. Transaction reconciliation connects an order or internal payment record to the relevant provider event. Payout reconciliation connects the provider’s reported payout to the bank entry, taking documented adjustments into account.

Those are related tasks, but a matched transaction does not by itself prove that a payout reached the bank. Keep the status of each task separate and make the supporting references available to the team investigating it.

Official [transaction-level settlement report documentation](https://docs.adyen.com/reporting/settlement-reconciliation/transaction-level/settlement-details-report/) illustrates why report scope matters: reports can contain transaction costs and settlement records, use account time-zone settings and be generated for particular merchant accounts or batches. These are provider-specific definitions; inspect the documentation for each actual feed rather than assuming all exports share one meaning.

Before importing a new feed, record its merchant scope, currency fields, event definitions, time basis and whether it is an incremental file or a replacement snapshot. Have finance and integration owners agree the interpretation together.

## Build matching rules around identity and context

Begin with stable references wherever the provider supplies them. Link the internal payment reference to the processor reference, merchant account and relevant event type. Preserve the original source values even if your application also stores a normalised version.

Then compare currency and amount at the appropriate level. An order total, captured amount, refund amount and net settlement amount can describe different things. A matching engine should not silently substitute one for another because the numbers happen to be close.

Treat partial operations explicitly. One order may have more than one capture or refund in a supported arrangement. Ask the provider which references distinguish those events and how corrections appear. Do not assume a one-to-one relationship merely because a spreadsheet has one row per order.

Use the [merchant services transaction workflow](/merchant-services) to frame questions about tracing a payment across operational stages. Your reconciliation process should preserve that history rather than collapse every stage into a single amount.

## Give each exception a useful reason

An exception reason should tell the next operator what to investigate. “Failed match” describes a result but provides no next step. Start with a small set of reasons that your team can distinguish reliably, then refine them using observed cases.

| Exception | First evidence to inspect | Closing action |
| --- | --- | --- |
| Provider record not yet present | Expected feed scope and arrival status | Match the later record or investigate a confirmed absence |
| Reference mismatch | Original order and processor identifiers | Repair an evidenced mapping without losing source values |
| Currency or amount difference | Event type, currency and adjustment records | Explain the difference or escalate the discrepancy |
| Repeated import | File identity and previous processing result | Record the repeat without creating duplicate entries |
| Unexplained payout difference | Batch details and bank reference | Reconcile supported adjustments or raise a provider case |

Keep a separate owner and next-review date for each open item. A reason code without an accountable person can become a permanent holding area. Equally, a review date should not automatically close an exception when the evidence is still missing.

Avoid storing sensitive payment information merely to make the queue look complete. Operational references and appropriately controlled source records should be sufficient for routine matching. Restrict access to the evidence according to the roles that actually need it.

## Worked example: 100 records, four exceptions

Imagine a fictional merchant with 100 internal payment records in the selected review scope. After the first import, 96 match to provider records. Three are not present in the imported reporting period, and one has a reference mapping discrepancy. These counts are illustrative and are not an industry benchmark.

The team records 96 matched items and four open exceptions. It does not label all four as missing money. The three absent records are investigated against the provider’s reporting cut-off and expected feed delivery, while the mapping discrepancy goes to the integration owner.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative reconciliation queue: 100 records comprise 96 matches, three timing exceptions and one reference exception" viewBox="0 0 760 250" font-family="Inter, sans-serif">
<rect width="760" height="250" rx="20" fill="#0F1729"/><text x="28" y="38" fill="#F4F7FC" font-size="21">100 records · explain the four exceptions</text><rect x="28" y="64" width="676" height="25" rx="5" fill="#3DDC97"/><rect x="704" y="64" width="21" height="25" fill="#6E9BFF"/><rect x="725" y="64" width="7" height="25" fill="#E6C27A"/><g font-size="22"><text x="28" y="132" fill="#3DDC97">96 matched</text><text x="280" y="132" fill="#6E9BFF">3 timing checks</text><text x="540" y="132" fill="#E6C27A">1 mapping check</text></g><g fill="#AEB9CC" font-size="15"><text x="28" y="167">Retain evidence</text><text x="280" y="167">Inspect expected feed</text><text x="540" y="167">Verify source references</text><text x="28" y="217">Illustrative counts; a match rate alone does not establish a complete reconciliation.</text></g></svg>
<figcaption>Separate exception reasons make the next action clearer than a single unmatched total.</figcaption>
</figure>

The next verified feed contains the three expected records. After matching them, the queue has 99 matched records and one remaining exception. The integration owner then establishes the correct mapping for the final item from retained source evidence, records the change and reruns the match.

At that point all 100 records in this defined scope match. That does not establish that every payout or every transaction outside the scope has reconciled. The team still checks completeness of the expected source files and performs its separate payout-to-bank comparison.

Now repeat the same import as a test. The result should still contain 100 records, not 200. If the provider issues a corrected file, the team must distinguish that correction from an identical repeat. Agree how prior results are superseded and how the audit trail records the change.

## Measure the queue without hiding difficult cases

Report the number and age of unresolved items alongside the matched population. Separate exceptions waiting for an expected file from those requiring investigation, and show material monetary exposure where it can be established accurately.

Avoid adding unlike currencies into an unexplained grand total. If management needs a converted view, document the conversion basis while retaining the source currency. Do not let a reporting convenience erase a currency mismatch in the underlying queue.

Track recurring causes. If the same reference problem returns after every release, closing individual cases is only part of the work. Link them to the underlying issue and verify that a proposed fix prevents the next occurrence without masking a different class of discrepancy.

Our [PSP launch guide](/blog/start-a-payment-service-provider) shows why explaining a payout belongs in an early pilot. Use this exception process when the operation grows beyond that first sample and needs repeatable daily ownership.

## What should you test before automating more matches?

Use a controlled sample with known expected outcomes. Include a repeated file, a corrected record, a partial refund, a late report and two unrelated payments with equal amounts. The objective is to show that the process preserves meaning, not simply that it produces a high match percentage.

1. Confirm all expected files and accounts are represented in the review scope.
2. Check that references, currency and event type survive normalisation.
3. Verify that repeated imports do not inflate records or totals.
4. Require evidence and an operator record for manual corrections.
5. Keep transaction matching distinct from payout-to-bank reconciliation.
6. Review unresolved exceptions with named owners before declaring the period complete.

Ask your finance adviser to confirm accounting treatment and your provider to explain its report definitions. AQ Pay is a technology provider and does not hold client funds by default; settlement arrangements remain governed by the relevant partner agreements.

For the next step, explore [AQ Pay’s white-label operations platform](/white-label-gateway) and [book a reconciliation workflow demo](/book-a-demo). Bring an anonymised exception sample, its source report and the questions your team could not yet resolve.
