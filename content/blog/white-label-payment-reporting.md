---
{
  "slug": "white-label-payment-reporting",
  "title": "White-label payment reporting: define what every total means",
  "seoTitle": "White-label payment reporting: define every total",
  "description": "Specify white-label payment reporting by merchant, event, currency and time window, with a worked report example and practical acceptance checklist.",
  "date": "2026-12-13",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "white-label payment reporting",
  "keywords": [
    "merchant reporting requirements",
    "payment report filters",
    "multi-currency payment reports",
    "payment reporting time zone",
    "payment report exports"
  ],
  "coverAlt": "Navy reporting lens groups three fictional payment records into separate EUR and GBP totals while a refund remains a separately labelled event.",
  "takeaways": [
    "Define the audience, event population, currency and time window before designing a dashboard.",
    "Keep different currencies and payment lifecycle events clearly labelled.",
    "Accept reports against a small known dataset, including filters, exports and access restrictions."
  ],
  "faq": [
    {
      "q": "What should white-label payment reporting include?",
      "a": "Define the merchant scope, event type, currency, time basis, identifiers and data freshness for each report. Then specify who may view or export it and which decision it supports."
    },
    {
      "q": "Can a dashboard combine several currencies?",
      "a": "It can show separate currency totals or an explicitly converted analytical view. A converted view needs a documented rate basis and should retain access to the original amounts and currencies."
    },
    {
      "q": "Why can two daily reports show different totals?",
      "a": "They may use different time zones, event types, merchant scopes or update times. Compare those definitions before assuming either total is wrong."
    },
    {
      "q": "Is a dashboard total proof of a bank payout?",
      "a": "No. A total of captured payments is a different measure from a payout or bank receipt. Use the relevant financial records and reconciliation process for that question."
    }
  ]
}
---

White-label payment reporting should make each number explainable: which merchant, which payment event, which currency and which period does it represent? A branded dashboard is useful only when its totals have clear definitions and the right people can inspect the supporting records.

For a PSP, ISO or software platform evaluating a [white-label payment gateway](/white-label-gateway), reporting acceptance should be part of the buying specification. Start with the decisions your merchants and operations team need to make. Then ask the provider to demonstrate the required views, exports and access boundaries using a small, known dataset.

This guide focuses on defining and accepting merchant-facing reports. It does not claim that every proposed reporting option is already available in AQ Pay. Confirm the exact fields, filters, export formats and permissions in your scoped implementation.

## White-label payment reporting begins with a named audience

Separate the merchant’s daily activity view from the operator’s portfolio view. A branch manager may need one location’s transactions, while the merchant’s finance team needs several locations. A platform administrator may need an aggregated operational view with different permissions again.

Write one sentence describing the decision each report supports. “Show captured sales by currency for this merchant’s selected day” is more precise than “show revenue”. The narrower description helps the supplier demonstrate the required behaviour and prevents design discussions from hiding data-definition gaps.

Official [gateway reporting and merchant-management information](https://www.nmi.com/products/payment-gateway/) illustrates how multiple merchant identifiers, branches and reporting can be separate product concerns. Use those distinctions to develop buyer questions, not as evidence that another vendor’s capabilities are included in your own proposal.

## Give each total a definition

For every headline measure, specify the event population. An authorisation, a capture and a refund describe different stages or operations. Choose the event that answers the business question and make that choice visible in the label or accompanying explanation.

Define the amount basis too. A gross captured amount, fees, refunds and a net settlement amount should not share an unexplained “total” label. Ask how partial operations and changes in status appear, and whether a report counts transactions, events or orders.

Then define the merchant scope. If a group operates multiple accounts, decide whether the report groups by legal merchant, branch, account or another agreed identifier. Record how those identifiers map to the merchant’s own naming system so an export remains understandable outside the portal.

| Specification item | Example buyer requirement | Acceptance evidence |
| --- | --- | --- |
| Audience | Merchant finance team | Approved role and account scope |
| Population | Captured payment events | Included records and event definition |
| Amount | Original amount by currency | Currency-labelled totals and rows |
| Time | Agreed reporting window | Visible time zone and boundary rule |
| Freshness | Latest included data timestamp | Timestamp or documented update behaviour |
| Export | Same filters as the view | Export checked against displayed records |

This is a specification template, not a universal accounting standard. Your finance team should approve labels and calculations for the business decisions they will support. Do not use a dashboard label to imply a financial treatment that has not been agreed.

## Worked example: three captures and a separate refund

Consider an illustrative test dataset for Merchant Cedar. It contains two captured payments of EUR 120 and EUR 80, plus one captured payment of GBP 50. It also contains a separate EUR 30 refund event. All four events are deliberately placed inside the selected reporting window for this example.

A report titled “Captured payments by currency” should show EUR 200 and GBP 50 for this dataset. Adding the amounts into an unlabeled 250 would discard the distinction between currencies. Subtracting the refund inside a total still called “captured payments” would change the meaning of the measure without saying so.

If finance requests a different measure called “captures less refunds in the selected window”, the illustrative EUR amount becomes EUR 170, while GBP remains GBP 50. That measure is not a payout calculation: fees, settlement timing and other adjustments have not been included.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative reporting groups captures of EUR 120 and EUR 80 into EUR 200, keeps GBP 50 separate and lists EUR 30 refund separately" viewBox="0 0 760 270" font-family="Inter, sans-serif"><rect width="760" height="270" rx="18" fill="#0F1729"/><text x="26" y="37" fill="#F4F7FC" font-size="22">Merchant Cedar · illustrative event set</text><g font-size="19"><text x="28" y="85" fill="#AEB9CC">Capture EUR 120 + EUR 80</text><text x="470" y="85" fill="#3DDC97">EUR 200 captured</text><text x="28" y="137" fill="#AEB9CC">Capture GBP 50</text><text x="470" y="137" fill="#6E9BFF">GBP 50 captured</text><text x="28" y="189" fill="#AEB9CC">Refund EUR 30</text><text x="470" y="189" fill="#E6C27A">Separate event</text></g><path d="M26 212H730" stroke="#AEB9CC" opacity=".3"/><text x="26" y="243" fill="#AEB9CC" font-size="14">Different currencies stay separate. Event labels define the calculation.</text></svg>
<figcaption>The same records can support different measures, provided the definitions remain explicit.</figcaption>
</figure>

Use a dataset like this during procurement and ask the supplier to explain the result. Then change one filter at a time. The purpose is to test whether users can understand the output, not to infer performance from an impressive-looking dashboard.

## Agree the reporting clock and update behaviour

A calendar date needs a time zone and a boundary rule. Ask whether the report uses event creation time, processing time or another documented timestamp. Two reports can both be correct while describing different windows or different stages of a payment.

Official [reporting time-zone documentation](https://docs.adyen.com/reporting/time-zone-setting) shows that account settings and report types affect reporting schedules. Treat those details as provider-specific. Ask your own supplier to demonstrate a record near the chosen cut-off and explain which day includes it.

Also ask what happens when later information changes a result. Is a past report regenerated, is a new adjustment shown, or is the original export preserved? Establish how the user can tell when the data was last updated and whether a downloaded file represents a fixed snapshot.

These questions prevent avoidable arguments between a screenshot taken in the morning and an export generated later. They also give support a useful diagnostic path: compare population, time window and freshness before escalating a supposed calculation error.

## Test exports and permissions alongside the screen

Download the report after applying a merchant, currency and event filter. Confirm that the export uses the intended scope and contains enough identifiers to trace the displayed result. Check column meanings and amount formatting before using the file in downstream tools.

Official [custom report documentation](https://developer.revolut.com/docs/guides/merchant/monitor-and-observe/reports-reconciliation) demonstrates how columns, time zones and filters can be configurable reporting options. That is a useful procurement reference, not a guarantee that every platform supports the same controls.

For access testing, use authorised test accounts representing different merchants or branches. Verify that a restricted user can obtain only the agreed data through both the portal and export flow. Agree a safe test with the provider; do not probe accounts outside your permission.

The [developer overview](/developers) is a starting point for discussing integrations and data delivery. Our [payment reconciliation guide](/blog/payment-reconciliation) covers the separate task of matching provider records and investigating differences. Reporting definitions help that work, but a chart is not itself a completed reconciliation.

## Turn the specification into launch acceptance

1. Name each audience and the decision its report supports.
2. Define merchant scope, event population and amount basis.
3. Specify currencies, time zone, cut-off and update behaviour.
4. Reproduce the expected result from a small known dataset.
5. Compare the displayed view with its filtered export.
6. Confirm access boundaries and assign an owner for definition changes.

Keep the accepted definitions with the implementation records. When a new field or measure is introduced, review its meaning before updating the visual design. AQ Pay provides technology and does not hold client funds by default; acquiring and settlement arrangements remain separate. Explore the [white-label platform scope](/white-label-gateway) and [book a reporting requirements discussion](/book-a-demo) with your merchant hierarchy and sample reports.
