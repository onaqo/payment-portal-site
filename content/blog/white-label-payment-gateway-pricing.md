---
{
  "slug": "white-label-payment-gateway-pricing",
  "title": "White-label payment gateway pricing: compare billable units and minimums",
  "seoTitle": "White-label payment gateway pricing: cost model",
  "description": "Compare white-label payment gateway pricing using billable events, included usage and minimums, with an illustrative cost model and downloadable worksheet.",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "white-label payment gateway pricing",
  "keywords": [
    "white-label gateway costs",
    "gateway monthly minimum",
    "payment platform licence fees",
    "billable payment attempts",
    "gateway pricing worksheet"
  ],
  "coverAlt": "Navy cost comparison shows two illustrative quote formula cards, one charging attempts and another charging successful payments with a usage minimum.",
  "takeaways": [
    "A per-transaction price is incomplete until the contract defines the billable event.",
    "Separate platform fees, usage minimums, included credits and external processing costs.",
    "Run the same low, expected and high usage scenarios against every written proposal."
  ],
  "faq": [
    {
      "q": "How much does a white-label payment gateway cost?",
      "a": "The amount depends on scope, deployment, usage definitions, support and the commercial agreement. Request a quote that separates setup, recurring platform charges, usage and excluded third-party costs."
    },
    {
      "q": "Are a monthly fee and a monthly minimum the same?",
      "a": "Not necessarily. A fixed fee may be added to usage, while a minimum may set a floor or be satisfied by eligible usage. Ask the provider to calculate a sample invoice using the exact contract wording."
    },
    {
      "q": "Are declined attempts always free?",
      "a": "Do not assume that. A contract may charge attempts, successful payments or other defined events. Confirm the treatment of declines, retries, refunds, tests and duplicate notifications."
    },
    {
      "q": "Are the example prices in this article AQ Pay prices?",
      "a": "No. They are invented inputs used to explain how quote structures differ. AQ Pay scopes licensing around tenants, connectors, volume tiers and support level rather than publishing a universal price in this guide."
    }
  ],
  "date": "2026-12-11"
}
---

White-label payment gateway pricing is meaningful only when the proposal defines what is billed. Two quotes with the same currency and a similar per-transaction rate can produce different invoices if one charges authorisation attempts and another charges successful payments. Minimums, credits and excluded services can matter as much as the headline rate.

When evaluating a [white-label payment gateway](/white-label-gateway), ask each provider to calculate the same sample month. Separate the technology licence from acquiring, processing and other third-party arrangements. A comparison should show both the price and the scope that price actually buys.

This guide explains a quote-normalisation method with fictional numbers. It is not a market price survey, an AQ Pay quotation or a forecast of your payment business’s costs. Use the signed terms and qualified advisers for contractual, accounting or tax questions.

## White-label payment gateway pricing starts with scope

Write down the merchants or tenants, connectors, environments, branding requirements and support level included in the proposal. Identify which items are already available and which require implementation work. A lower recurring fee is not directly comparable if the two proposals cover different responsibilities.

Official [gateway pricing documentation](https://akurateco.com/pricing) provides one example of separating setup, platform and transaction charges while excluding acquiring and processing fees. Another [platform pricing page](https://www.shuttleglobal.com/pricing/) illustrates a different structure using included transaction credit and a minimum purchase. These are examples of commercial structures, not endorsements or universal market terms.

For your proposal, replace category labels with precise definitions. “Connector included” might refer to an existing technical integration, but you still need to confirm activation, testing, contractual eligibility and any work specific to your payment flow.

AQ Pay’s service page states that licensing is scoped around tenants, connectors, volume tiers and support level. Request a written proposal for your intended model rather than treating an illustrative merchant fee schedule as the price of the platform licence.

## What does the vendor mean by a transaction?

Ask the provider to list every billable event and the source used to count it. Possibilities to clarify include an authorisation request, a successful payment, a refund or another operation defined in the agreement. Do not assume these events share a price or are all chargeable.

Establish how retries are counted. One customer order may generate more than one attempt, so an order forecast alone may not predict usage charges. Also clarify how the invoice treats duplicate requests, repeated notifications, test activity and technical failures.

For percentage-based charges, identify the amount base and currency. For fixed charges, identify the unit and any rounding rule. Keep those details alongside the rate so an analyst can reproduce the invoice from the same operational records.

| Quote item | Definition to obtain | Why it changes the model |
| --- | --- | --- |
| Setup | One-time work and acceptance conditions | Determines initial cash requirement |
| Platform fee | Fixed recurring scope | May apply even during low usage |
| Usage charge | Billable event and rate | Determines which activity creates cost |
| Minimum | Floor, credit or commitment mechanism | Can dominate quieter months |
| Included allowance | Eligible units and expiry rules | Changes how overage is calculated |
| External services | Exclusions and separate contracts | Prevents an incomplete total |

## Worked example: two fictional quotes

Assume a platform forecasts 100,000 authorisation attempts and 80,000 successful payments in a month. These are invented usage inputs. Both fictional quotes below exclude setup, taxes, acquiring, processing and all other external costs, and neither includes a free allowance.

Quote A charges a £900 monthly platform fee plus £0.02 for every authorisation attempt. Its modelled monthly technology cost is £900 plus £2,000, or £2,900.

Quote B charges a £1,200 platform fee plus £0.015 for every successful payment, with a £1,500 minimum applying to the usage component alone. Actual usage would be £1,200, so the minimum applies: £1,200 platform fee plus £1,500 usage, or £2,700.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative quote comparison: A costs 2900 pounds using attempt charges; B costs 2700 pounds using a separate usage minimum" viewBox="0 0 760 260" font-family="Inter, sans-serif">
<rect width="760" height="260" rx="20" fill="#0F1729"/><text x="28" y="36" fill="#F4F7FC" font-size="21">Same forecast · different billable units</text><g fill="#0F1729" stroke-width="2"><rect x="28" y="61" width="336" height="140" rx="12" stroke="#6E9BFF"/><rect x="396" y="61" width="336" height="140" rx="12" stroke="#3DDC97"/></g><g fill="#F4F7FC" font-size="22"><text x="48" y="97">Quote A · £2,900</text><text x="416" y="97">Quote B · £2,700</text></g><g fill="#AEB9CC" font-size="16"><text x="48" y="131">£900 + 100,000 × £0.02</text><text x="48" y="167">Charges authorisation attempts</text><text x="416" y="131">£1,200 + max(£1,500, £1,200)</text><text x="416" y="167">Usage minimum applies</text></g><text x="28" y="235" fill="#E6C27A" font-size="14">Invented quotes; excludes setup, tax, acquiring, processing and other costs.</text></svg>
<figcaption>The lower unit rate does not explain the total without the minimum and billing basis.</figcaption>
</figure>

Now model a quieter month with 20,000 attempts and 16,000 successful payments. Quote A becomes £900 plus £400, or £1,300. Quote B remains £2,700 because its £1,500 usage minimum still applies. The ordering reverses without either vendor changing its rate.

That does not make one fictional quote universally better. Scope, service quality, contractual commitments and your actual usage pattern still matter. The example simply shows why an expected-volume calculation should be accompanied by a low-volume scenario.

Use the [gateway pricing worksheet CSV](/blog/resources/gateway-pricing-worksheet.csv) to record the assumptions and independently verify the arithmetic. It contains illustrative rows, not live vendor quotations or spreadsheet formulas.

## Model the first year without hiding exclusions

Separate initial work from recurring costs. If setup is payable at signing and integration work is payable at milestones, show those dates in a cash plan instead of presenting only an annual average. Confirm whether billing begins at contract signature, provisioning or another defined event.

Calculate recurring months using the expected activity for each month. Multiplying the best-case mature-month estimate by twelve can hide a slow launch or a seasonal business. Record any commitment that continues while merchant onboarding or partner approval is delayed.

List exclusions even when their final amounts are unknown. An unspecified acquiring cost should remain an open line, not silently become zero. Do the same for optional support, custom work, migration and external services where they apply.

Our [white-label gateway migration guide](/blog/white-label-payment-gateway-migration) explains why an old servicing arrangement may continue after new traffic moves. Include any agreed overlap cost in the project plan rather than assuming the old contract ends on launch day.

## Ask for an invoice rehearsal

Give each shortlisted provider the same activity sample and request a sample invoice calculation. Include a successful payment, a declined attempt, a retry, a refund and a test operation. Ask the provider to identify which entries are charged and the clause or pricing definition behind each treatment.

Then reconcile the sample invoice to the usage report. Can finance reproduce the count? Can operations identify the related transactions? If a minimum or credit changes the final amount, the sample should show that adjustment separately.

For scope comparison, our [white-label provider guide](/blog/white-label-payment-gateway-providers) supplies buyer questions rather than invented rankings. Use the [developer overview](/developers) to clarify which integrations and environments are actually required for the proposed implementation.

Keep merchant pricing distinct from platform procurement. The fees you charge your own merchants and the licence you buy are separate commercial decisions; one should not be assumed to cover every cost of the other.

## Make the buying decision reviewable

1. Agree identical scope assumptions across the proposals being compared.
2. Define each billable event and how retries and unsuccessful activity are treated.
3. Separate fixed fees, usage, minimums and included allowances.
4. Calculate low, expected and high scenarios using the same populations.
5. Identify exclusions, launch dependencies and contractual commitments.
6. Verify a sample invoice against a sample usage report before relying on the model.

AQ Pay provides technology and does not hold client funds by default. Its licence excludes acquiring, settlement banking and regulatory licences; partner acceptance remains separate. For the next step, explore [AQ Pay’s white-label platform](/white-label-gateway) and [book a licensing scope discussion](/book-a-demo) with your tenant, connector, usage and support requirements.
