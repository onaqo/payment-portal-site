---
{
  "title": "UPI payments for businesses: separate mandates from money",
  "seoTitle": "UPI payments for businesses: mandates and money",
  "description": "Plan UPI payments for businesses with a clear distinction between checkout, AutoPay mandates and collected money, plus a worked subscription example.",
  "slug": "upi-payments-for-businesses",
  "date": "2026-11-26",
  "category": "Explainers",
  "market": "India & Asia",
  "primaryKeyword": "UPI payments for businesses",
  "keywords": [
    "UPI AutoPay",
    "UPI intent",
    "dynamic QR payments",
    "recurring payment mandates",
    "subscription payment operations"
  ],
  "coverAlt": "A navy subscription ledger compares 100 registered mandates with 82 paid invoices and 18 invoices needing review, for an illustrative ₹499 plan.",
  "takeaways": [
    "Choose the checkout flow for the customer’s device and distinguish one-off purchases from recurring mandates.",
    "A registered mandate is permission for a defined payment arrangement, not evidence that an invoice has been paid.",
    "Keep subscription cancellation, mandate status and individual debit outcomes visible to operations."
  ],
  "faq": [
    {
      "q": "What is the difference between UPI intent and UPI AutoPay?",
      "a": "Intent is a way to hand the customer to a UPI app as part of a payment journey. AutoPay concerns a recurring mandate and its subsequent debits. They describe different aspects of the payment experience, so they should not be treated as interchangeable checkout buttons."
    },
    {
      "q": "Does an active UPI mandate mean the subscription has been paid?",
      "a": "No. Match each invoice to a verified debit outcome before recording it as paid. Keep the mandate record separate so support can distinguish payment permission from collection."
    },
    {
      "q": "Should an online business build a new UPI Collect checkout?",
      "a": "Ask the acquiring provider for its current supported and compliant flow. NPCI has directed app and mobile-web merchants towards intent and other web merchants towards dynamic QR instead of Collect; do not base a new build on an old integration tutorial."
    },
    {
      "q": "Does cancelling a subscription automatically refund earlier UPI payments?",
      "a": "Do not assume it does. Record the subscription cancellation, mandate action and any refund request separately, then confirm each outcome through the provider. Explain the applicable service and refund policy clearly to the customer."
    }
  ]
}
---

UPI payments for businesses involve more than choosing a button at checkout. A one-off purchase, permission to collect recurring payments and a completed subscription debit are different records. If your platform treats all three as “UPI enabled”, support and finance can struggle to explain what actually happened.

This guide focuses on that distinction. It gives merchants and platforms a practical way to specify one-off checkout and recurring billing, then uses an illustrative subscription month to show why registered mandates should never be counted as collected revenue.

Start a [merchant services](/merchant-services) discussion with your business model, customer devices, billing frequency and cancellation policy. Ask the proposed processing partner to confirm eligibility and supported flows before development. AQ Pay provides payment technology; it does not hold client funds by default, and availability depends on the relevant partners and their review.

## UPI payments for businesses: choose the right journey

Define what the customer is agreeing to before choosing the interface. Is this a single purchase, or permission for future debits under a specified arrangement? The wording, records and support requirements differ.

| Business requirement | Journey to discuss with the provider | Record your business needs |
| --- | --- | --- |
| One-off purchase on a phone | A supported UPI app hand-off using intent | Order and verified payment result |
| One-off purchase on another web device | A supported dynamic QR checkout | Order, payment request and verified result |
| Recurring subscription | AutoPay registration and subsequent debit handling | Mandate, subscription and separate invoices |
| Ending a subscription | Customer cancellation plus the appropriate mandate action | Requested action, confirmed outcome and service end date |

NPCI’s [merchant interoperability circular](https://www.npci.org.in/uploads/UPI_OC_190_FY_23_24_Reiteration_of_compliance_to_OC_163_OC_163_A_and_OC_100_f3f20e12b6.pdf) directs app and mobile-web merchants towards intent, and other web merchants towards dynamic QR instead of Collect. It also calls for prominent access to payment through UPI apps. Have your acquiring provider confirm the current implementation requirements for the devices you support.

Avoid turning an older tutorial into a product specification. Ask the provider to demonstrate the actual supported flow, including the displayed merchant identity, rather than accepting a generic list of UPI integration modes.

## Keep permission separate from the invoice

For recurring billing, design three linked records: the subscription describing the service, the mandate describing the authorised arrangement, and the invoice describing a particular amount due. Attach each debit attempt and its final outcome to the relevant invoice.

This is a proposed operational model, not a requirement to use these exact database names. Its purpose is to stop a registration event from being mistaken for a successful collection. It also lets support answer whether a customer has an active service, a usable mandate and an unpaid invoice without treating those as the same question.

The RBI’s [Digital Payments – E-mandate Framework, 2026](https://www.rbi.org.in/SCRIPTS/BS_ViewMasDirections.aspx?id=13374) covers recurring transactions using UPI as well as cards and prepaid payment instruments. It requires authenticated registration and provides for mandate validity, withdrawal and transaction notifications. For ordinary recurring charges, issuers must send advance notification at least 24 hours before debit; the framework specifies exceptions for certain auto-replenishment use cases.

Ask the provider to identify who performs each required step and how your application receives evidence of it. Confirm the authentication requirements, applicable limits and notification treatment for your use case with the provider and adviser. A merchant reminder email should not be assumed to replace an issuer’s required notification.

## Work through an illustrative subscription month

Consider a fictional learning platform charging ₹499 for a monthly plan. It has 100 registered mandates at the start of a billing run. These numbers are invented to explain the operating model; they are not market statistics or an AQ Pay customer result.

For this simplified example, assume each account has one ₹499 invoice due, with no discounts, credits or tax adjustments. The scheduled invoice total is 100 × ₹499 = ₹49,900. Registration alone does not establish how much of that amount has been paid.

After the platform checks the provider’s results, it records 82 successful collections, 10 invoices whose attempts failed and eight invoices still awaiting a resolved outcome. The confirmed collected amount is therefore 82 × ₹499 = ₹40,918. The remaining ₹8,982 belongs in a review queue, separated into ₹4,990 failed and ₹3,992 unresolved.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative subscription run: 100 invoices at 499 rupees each produce 82 paid, 10 failed and 8 unresolved outcomes" viewBox="0 0 760 280" font-family="Inter, sans-serif">
<rect width="760" height="280" rx="20" fill="#0F1729"/>
<text x="28" y="40" fill="#F4F7FC" font-size="20">100 invoices · ₹499 each · ₹49,900 scheduled</text>
<rect x="28" y="70" width="577" height="34" rx="6" fill="#3DDC97"/><rect x="608" y="70" width="70" height="34" fill="#E6C27A"/><rect x="681" y="70" width="51" height="34" rx="4" fill="#6E9BFF"/>
<text x="28" y="149" fill="#3DDC97" font-size="23">82 paid</text><text x="290" y="149" fill="#E6C27A" font-size="23">10 failed</text><text x="525" y="149" fill="#6E9BFF" font-size="23">8 unresolved</text>
<text x="28" y="188" fill="#F4F7FC" font-size="26">₹40,918</text><text x="290" y="188" fill="#F4F7FC" font-size="26">₹4,990</text><text x="525" y="188" fill="#F4F7FC" font-size="26">₹3,992</text>
<text x="28" y="244" fill="#AEB9CC" font-size="15">Illustrative gross collections, before fees, refunds or settlement adjustments.</text>
</svg>
<figcaption>Count confirmed invoice payments separately from registered mandates and scheduled billing.</figcaption>
</figure>

Do not describe the ₹40,918 as the bank settlement amount. This example deliberately stops at verified gross collections. Finance still needs to explain any fees, refunds and settlement adjustments using the relevant provider reports.

The 18 invoices needing review also require different actions. Failed attempts need a documented recovery decision under the provider’s rules and the customer agreement. Unresolved attempts need investigation before another collection is requested. A single “retry all unpaid” button would hide that distinction.

## Make cancellation a visible operational process

Write a cancellation procedure that records what the customer requested, when the request arrived and when service access should end. Then record the related mandate action and its confirmed outcome separately. Do not label a requested action as completed while the integration is still awaiting confirmation.

In the fictional platform, a customer might cancel after paying for the current month but before the next invoice is raised. Operations should be able to explain the remaining access period, whether another invoice will be created and the status of the mandate action. Any refund question needs its own decision and record under the published terms.

Rehearse a second scenario in which cancellation arrives while a debit is unresolved. Ask the provider how that in-flight transaction is handled, which evidence establishes the result and who investigates an unexpected debit. Avoid promising that an action on the subscription instantly reverses every payment already in progress.

Bring these event and status requirements to the [payment integration resources](/developers). Require engineering and support to agree on customer-facing language for requested, pending and confirmed actions.

## Use an evidence checklist for recurring billing

A successful registration demonstration is only one part of readiness. Use the following original checklist to assess the proposed implementation with operations and the processing partner.

1. **Customer agreement:** show the amount or agreed variable arrangement, frequency, validity and cancellation route clearly before registration.
2. **Record linkage:** trace a subscription to its mandate, invoice and individual debit outcome without searching by customer name alone.
3. **Notification ownership:** document the issuer and provider responsibilities, your own reminders and how failures are escalated.
4. **Status interpretation:** demonstrate active permission with an unpaid invoice, a failed debit and an unresolved result as separate cases.
5. **Cancellation handling:** show the requested action, confirmed mandate status, service end date and treatment of any in-flight debit.
6. **Finance reconciliation:** match confirmed collections and later adjustments to the reports and credits provided under your settlement arrangement.

For each item, retain a test reference, the observed result and the named owner. If the sandbox cannot demonstrate a scenario, record that limitation and agree a controlled way to verify it before broad rollout. Use the [India payment gateway acceptance guide](/blog/payment-gateway-in-india) for the wider checkout, refund and settlement rehearsal.

## Turn the results into useful business reporting

Give management separate figures for registered mandates, invoices due, confirmed collections and outstanding invoices by reason. Track cancellation requests awaiting confirmation as an operational queue rather than burying them in a general failure count.

For the sample platform, “100 mandates registered” describes adoption. “82 invoices paid” describes collection for that billing run. Neither alone explains customer retention, profitability or cash in the bank. Define those measures separately and keep the reporting period visible.

Next, take one representative subscription and its cancellation journey to an [AQ Pay merchant services review](/merchant-services). [Book a payments demo](/book-a-demo) with the proposed records and checklist to establish the supported flows, partner responsibilities and evidence needed for your launch.
