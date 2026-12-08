---
{
  "slug": "payment-gateway-singapore",
  "title": "Payment gateway Singapore: compare PayNow and card operations",
  "seoTitle": "Payment gateway Singapore: PayNow and cards",
  "description": "Choosing a payment gateway Singapore businesses can operate confidently? Compare PayNow and card confirmation, refunds and reporting with a checklist.",
  "category": "Guides",
  "market": "India & Asia",
  "primaryKeyword": "payment gateway Singapore",
  "keywords": [
    "PayNow merchant payments",
    "Singapore card acceptance",
    "SGQR payments",
    "payment confirmation",
    "Singapore payment reconciliation"
  ],
  "coverAlt": "Navy payment operations desk with separate PayNow and card receipt rolls showing illustrative S$72 and S$108 orders.",
  "takeaways": [
    "Compare the complete payment workflow, including confirmation, refunds and reporting, for each method.",
    "SGQR describes a shared QR standard; verify which payment schemes your specific arrangement accepts.",
    "Separate customer payment confirmation from your provider\u2019s reporting and settlement arrangements."
  ],
  "faq": [
    {
      "q": "What should I compare when choosing a payment gateway in Singapore?",
      "a": "Compare eligibility, payment methods, verified payment status, refunds, reporting and the actual provider agreement. Ask for a representative test journey rather than choosing only from a list of payment logos."
    },
    {
      "q": "Are PayNow and SGQR the same thing?",
      "a": "No. PayNow is a transfer service, while SGQR is a standardised QR label that can combine multiple payment schemes. Check the supported options on the label and with the merchant\u2019s provider."
    },
    {
      "q": "Can I fulfil an order using a customer payment screenshot?",
      "a": "Use your agreed merchant-side confirmation source to verify the order. A screenshot alone does not reconcile the amount, recipient and transaction reference in your own records."
    },
    {
      "q": "Does AQ Pay guarantee PayNow availability for my business?",
      "a": "No. Confirm connector availability, market coverage and eligibility during scoping. AQ Pay provides technology; acquiring and payment partners make their own acceptance decisions."
    }
  ],
  "date": "2026-12-08"
}
---

A payment gateway Singapore businesses can operate reliably should provide more than familiar payment logos. Compare how each method confirms payment, links money to an order, handles a refund and produces finance records. A strong evaluation follows those steps separately for PayNow and cards instead of assuming that one checkout means one operational process.

Before discussing [merchant services and payment gateway integration](/merchant-services), prepare a short payment-method checklist for your actual business. Include your customer markets, order values, delivery model and existing provider relationships. Ask for documented coverage and a supported test flow; availability depends on the provider and your business eligibility.

This guide focuses on operational selection for Singapore merchants. It does not rank providers or assume that every gateway supports the same local methods, contracts or settlement arrangements.

## Payment gateway Singapore: what are you actually comparing?

Separate the customer-facing checkout from the provider relationship behind it. Record the legal entity receiving the service, the payment methods enabled and who supplies merchant support. Ask which party provides transaction confirmation, reporting and refunds for each method.

A gateway may make different payment methods look consistent to a customer while their operational dependencies remain different. Your team needs to know where to look when an order is unpaid, a notification is delayed or a refund cannot yet be confirmed.

Use a small set of representative orders in the evaluation. A local customer buying a physical item, an overseas customer paying by card and a customer asking for a partial refund may expose different requirements. These are scenarios to discuss, not claims that a particular provider supports every case.

## How do PayNow and SGQR differ?

The Association of Banks in Singapore explains that [PayNow Corporate](https://www.abs.org.sg/e-payments/pay-now) lets entities send and receive Singapore-dollar funds through participating banks and major payment institutions by linking their UEN to a Singapore bank or e-wallet account. Registration is handled through the participating institution. Ask that institution about the specific arrangement available to your entity.

MAS describes [SGQR](https://www.mas.gov.sg/development/e-payments/sgqr) as a standardised QR code that combines multiple payment schemes on one label. The label shows the options a merchant accepts; it is not a promise that every payment app or method works for every merchant.

For your selection exercise, record the supported scheme, provider and confirmation source rather than writing only “QR payments”. If a proposal mentions newer interoperability features, ask which are available in your contracted service today and which are planned. Do not make a purchasing decision from a roadmap alone.

Keep the checkout design grounded in those answers. Show methods your particular arrangement supports and explain the next step clearly when a customer must use a separate banking or payment application.

## Compare the operational evidence for each method

Ask the provider to complete the following table using its actual service documentation. A blank answer becomes a follow-up question rather than an assumption carried into launch.

| Area | PayNow journey to confirm | Card journey to confirm |
| --- | --- | --- |
| Customer completion | Supported app or QR flow | Hosted or embedded checkout flow |
| Merchant confirmation | Trusted notification or verified query | Authorisation, capture and final status definitions |
| Order matching | Reference, amount and recipient mapping | Order, payment and provider references |
| Refund servicing | Supported process and completion evidence | Supported refund operation and status |
| Finance records | Transaction and receipt records provided | Transaction, fee and settlement records provided |

Ask about fees and reporting against the actual agreement. A transfer arriving quickly does not answer every question about a gateway’s billing, reporting cut-offs or service charges. Likewise, a successful card authorisation is not a substitute for understanding capture and settlement.

Request sample records with personal information removed. Your finance and support teams should be able to explain the same transaction using consistent references without passing sensitive payment details between spreadsheets.

## Worked example: two orders, two confirmation paths

Consider a fictional Singapore shop with order S301 for S$72 paid through its supported PayNow flow and order S302 for S$108 paid by card. The amounts and references are illustrative, with fees and tax treatment omitted for simplicity. They are not provider prices or customer results.

The combined order value is S$180. That total is useful for the sales list, but it does not establish that S$180 has reached one bank account or appears in a single settlement batch.

For S301, the shop checks the merchant-side confirmation source agreed with its provider. It matches the order reference, amount and receiving arrangement before releasing the goods. For S302, the shop checks the card payment state required by its fulfilment policy, using the provider’s documented meaning of that state.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative Singapore orders: S301 for 72 Singapore dollars follows PayNow confirmation; S302 for 108 Singapore dollars follows card processing status" viewBox="0 0 760 230" font-family="Inter, sans-serif">
<rect width="760" height="230" rx="20" fill="#0F1729"/><text x="28" y="36" fill="#F4F7FC" font-size="21">S$180 in orders does not prove one S$180 payout</text><g fill="#0F1729" stroke-width="2"><rect x="28" y="62" width="336" height="113" rx="12" stroke="#3DDC97"/><rect x="396" y="62" width="336" height="113" rx="12" stroke="#6E9BFF"/></g><g fill="#F4F7FC" font-size="21"><text x="48" y="98">S301 · S$72 · PayNow</text><text x="416" y="98">S302 · S$108 · Card</text></g><g fill="#AEB9CC" font-size="16"><text x="48" y="131">Match merchant confirmation</text><text x="48" y="155">to the correct order</text><text x="416" y="131">Check the required payment state</text><text x="416" y="155">and subsequent finance records</text></g><text x="28" y="207" fill="#E6C27A" font-size="14">Illustrative amounts; fees, taxes and provider-specific timing are excluded.</text></svg>
<figcaption>A common order list should preserve the evidence behind each payment method.</figcaption>
</figure>

Now introduce an exception: the customer for S301 sends a screenshot, but the shop cannot yet locate the matching merchant-side record. The support team keeps the order in its review state and follows the provider’s investigation process. It does not manually mark the order paid solely to clear the queue.

If the confirmation later arrives, the team matches it to the existing order. It should not create a new sale simply because a late event was received. Ask your integration team to demonstrate how repeated notifications are handled without duplicating business actions.

## Rehearse refunds and customer support before launch

Choose a completed test payment and ask for a partial refund demonstration using the provider’s supported process. Document the original reference, requested amount, responsible staff member and evidence of completion. If the method has no automated refund operation in the proposed integration, agree the authorised servicing process before launch.

Avoid treating all payment methods as if they have identical dispute or refund mechanisms. Ask the relevant provider to explain customer escalation, correction and refund routes for its service. Your support scripts should reflect those answers.

Include one delayed confirmation and one amount mismatch in the rehearsal. Identify who can investigate, who can approve a correction and how the customer receives an update. Keep uncertain cases visible rather than allowing a dashboard total to hide them.

Our [payment gateway API integration guide](/blog/payment-gateway-api-integration) helps frame the integration boundary. Use the [developer overview](/developers) to prepare questions about event notifications, status queries and test environments for your particular connection.

## What should be agreed before choosing a provider?

Use this final checklist to make the proposal reviewable:

1. Confirm your entity, industry and intended methods are eligible under the proposed agreement.
2. Name the provider and trusted confirmation source for every payment method.
3. Demonstrate order matching and safe handling of delayed or repeated events.
4. Document refund ownership, exception handling and customer support escalation.
5. Review sample reports, contractual fees and the actual settlement arrangements.
6. Record outstanding connector work and who must complete it before launch.

Ask for answers in writing and distinguish available functionality from planned delivery. Keep specialist legal, tax and regulatory questions with the relevant advisers and institutions rather than inferring an answer from the gateway’s user interface.

AQ Pay provides technology and does not hold client funds by default. Method coverage depends on connected providers, region and eligibility, and acquiring partners make approval decisions. For the next step, explore [AQ Pay merchant services](/merchant-services) and [book a payment integration demo](/book-a-demo) with your payment-method checklist and representative order scenarios.
