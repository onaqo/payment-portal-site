---
{
  "slug": "cross-border-payments",
  "title": "Cross-border payments: separate acquiring from currency conversion",
  "seoTitle": "Cross-border payments: acquiring and currency",
  "description": "Plan cross-border payments by separating local acquiring, presentment currency and settlement, with an illustrative conversion example and buyer checklist.",
  "date": "2026-12-13",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "cross-border payments",
  "keywords": [
    "local acquiring",
    "presentment currency",
    "settlement currency",
    "like-for-like settlement",
    "cross-border card processing"
  ],
  "coverAlt": "Navy currency bridge illustrates a fictional EUR 200 sale converted at 0.85 into GBP 170 before fees, with acquiring eligibility shown as a separate question.",
  "takeaways": [
    "Presentment currency, acquiring arrangements and settlement currency are separate decisions.",
    "Ask where conversion occurs and which party supplies each rate and fee.",
    "A gateway connection does not establish merchant eligibility or guarantee approval."
  ],
  "faq": [
    {
      "q": "Are cross-border payments the same as currency conversion?",
      "a": "No. A payment can involve parties in different countries without a currency conversion. Check the actual acquiring arrangement and each currency used rather than treating currency alone as the definition."
    },
    {
      "q": "Does charging in a local currency mean local acquiring?",
      "a": "No. Presentment currency describes the currency of the charge, while acquiring describes the processing relationship. Ask the provider to confirm the arrangement for the merchant entity and market."
    },
    {
      "q": "What does like-for-like settlement mean?",
      "a": "It generally describes settlement without converting the payment currency into another currency. Availability depends on the provider, payment method, account and banking arrangements; obtain written confirmation for your use case."
    },
    {
      "q": "Will local acquiring guarantee higher approval rates?",
      "a": "No. Eligibility, issuer decisions, traffic characteristics and many other factors still matter. Evaluate comparable traffic and the complete operating arrangement rather than promising an uplift."
    }
  ]
}
---

Cross-border payments require separate decisions about acquiring, the currency charged to the customer and the currency received by the merchant. A local-currency checkout does not prove that local acquiring is in place. Equally, accepting an international customer does not automatically mean every payment requires currency conversion.

For a merchant or platform expanding into another market, map the actual payment path before comparing headline rates. A [payment orchestration platform](/payment-orchestration) can help coordinate agreed provider connections, but technical connectivity does not create an acquiring agreement, a permitted operating model or eligibility for settlement in a chosen currency.

This guide focuses on cross-border card acceptance and currency decisions. It is not a remittance guide or a country-by-country regulatory opinion. Confirm legal, tax, banking and acquiring requirements with the relevant providers and qualified advisers before implementing a new market arrangement.

## Cross-border payments involve several different locations

Write down the merchant’s contracting entity, its operating markets, the customer or card-issuing market, and the proposed acquiring relationship. Ask the acquirer how it classifies the transaction and which contractual conditions apply. Do not infer that classification from a website domain or a currency symbol.

Local acquiring refers to an acquiring arrangement in the relevant market; cross-border acquiring involves a different geographical arrangement. The exact permitted setup depends on the entities and rules involved. Official [local and cross-border acquiring guidance](https://www.adyen.com/en_GB/knowledge-hub/cross-border-payments-go-global-process-local) illustrates why the processing arrangement is a distinct consideration from the front-end checkout experience.

Treat any provider’s claims about performance or cost as claims about its offering, not as a universal outcome. Request the proposed merchant setup, contractual scope and an explanation of applicable fees. Your own decision should rely on the offer and evidence for your business.

## Which currency does each party actually use?

Presentment currency is the currency in which the customer is charged. Settlement currency is the currency used to settle funds to the merchant under the provider’s arrangement. The customer’s card or payment account can have another currency again.

Official [supported-currency documentation](https://docs.stripe.com/currencies) distinguishes customer payment-method currency, charge currency and settlement currency. It explains that different currencies can introduce conversion and that an issuer may charge the customer a foreign-exchange fee. Do not assume a merchant’s provider controls every charge the customer’s bank might apply.

Ask the provider to identify each conversion point. Does it convert the merchant’s balance? Does the issuer handle conversion for the customer? What is the rate source, when is it fixed, and which fee is separate? Keep those questions tied to the actual method and agreement rather than using one blended “FX cost” assumption.

| Decision | Question to resolve | Evidence to request |
| --- | --- | --- |
| Merchant eligibility | Can this entity use the proposed arrangement? | Written acquiring scope and conditions |
| Charge currency | What amount and currency will the customer see? | Checkout and transaction examples |
| Merchant conversion | Where is conversion performed, if any? | Rate basis and fee definition |
| Settlement | Which currency and account receive the funds? | Settlement and payout configuration |
| Refund | How is the original charge reversed or refunded? | Provider-specific refund treatment |

## Worked example: one sale, two possible currency paths

Consider a fictional merchant charging EUR 200. In Scenario A, its provider converts that amount into GBP using an invented rate of GBP 0.85 per EUR. The converted amount is GBP 170 before any fees, reserves or other adjustments. This is a simple arithmetic illustration, not a live exchange rate, quote or expected payout.

In Scenario B, assume the merchant is eligible to settle the same sale in EUR without conversion at that stage. The starting settlement amount remains EUR 200 before fees and adjustments. That does not establish which scenario is cheaper: the merchant may have different banking costs or may later need to convert EUR for its own expenses.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative EUR 200 charge has two paths: conversion at an invented 0.85 rate gives GBP 170, or eligible same-currency settlement keeps EUR 200 before adjustments" viewBox="0 0 760 260" font-family="Inter, sans-serif"><rect width="760" height="260" rx="18" fill="#0F1729"/><text x="28" y="40" fill="#F4F7FC" font-size="22">One charge · two illustrative currency paths</text><path d="M180 132H280V91H400M280 132V183H400" fill="none" stroke="#6E9BFF" stroke-width="3"/><g fill="#F4F7FC" font-size="23"><text x="28" y="138">EUR 200</text><text x="420" y="97">GBP 170 at 0.85</text><text x="420" y="189">EUR 200 retained</text></g><text x="28" y="236" fill="#E6C27A" font-size="14">Invented rate; before fees and adjustments; eligibility must be confirmed.</text></svg>
<figcaption>Compare the whole currency path, including any later conversion needed by the merchant.</figcaption>
</figure>

Official [settlement documentation](https://docs.adyen.com/account/getting-paid) describes like-for-like settlement where the currency is also supported for settlement by the payment method. That is a provider-specific availability condition, not a promise that every merchant can receive every presentment currency unchanged.

For the fictional merchant, the next useful question is what it needs the funds for. If its suppliers invoice in EUR, retaining EUR may serve an operational purpose. If its expenses are in GBP, a later conversion still needs evaluation. The acquiring arrangement remains a separate question in both scenarios.

## Compare proposals on the same assumptions

Give providers the same merchant entity, transaction markets, payment methods, currencies and forecast volumes. Ask them to separate processing charges, cross-border charges, conversion charges and banking or payout charges where applicable. An unspecified cost is an unanswered question, not zero.

Request a worked settlement example using the same fictional sale amount. Ask where the rate appears, how fees are shown and which adjustments can change the amount paid out. Preserve the source currency and the converted amount so finance can follow the calculation.

Compare contractual commitments as well as variable fees. A setup that works for a mature business may be unsuitable for a market trial if it adds fixed costs or operating obligations. Your commercial reviewer should assess the complete proposal instead of selecting solely on the lowest advertised percentage.

## Test refunds and reporting before expanding traffic

A successful charge is only the beginning of the operating journey. Ask how refunds are funded, which currency the customer receives and how the merchant sees any conversion effect. Use the provider’s documented treatment; do not assume the original conversion rate is automatically reused.

Then test that reports preserve the identifiers, amounts and currencies needed to explain the transaction. Our [payment reconciliation guide](/blog/payment-reconciliation) describes how to investigate differences without treating every unmatched record as missing funds. Agree which report represents the charge, settlement and payout stages.

For acquiring questions, review the [merchant services overview](/merchant-services). For provider selection, the [multi-acquirer strategy guide](/blog/multi-acquirer-strategy) helps distinguish useful coverage from merely adding another connection. Neither a second connector nor a new currency label guarantees a different commercial outcome.

## Make the market decision reviewable

1. Confirm the merchant entity and permitted acquiring arrangement.
2. Record customer charge, settlement and payout currencies separately.
3. Identify conversion points, rate timing and all quoted fee categories.
4. Compare the same sale and refund examples across proposals.
5. Verify banking requirements and reporting outputs before launch.
6. Define a limited, measurable rollout with named commercial and operational owners.

AQ Pay provides technology and does not hold client funds by default. Acquirers retain their approval decisions, and local-market eligibility must be confirmed separately. Explore [AQ Pay’s orchestration capabilities](/payment-orchestration) and [book a market-scope discussion](/book-a-demo) with your entities, currencies and proposed provider arrangements.
