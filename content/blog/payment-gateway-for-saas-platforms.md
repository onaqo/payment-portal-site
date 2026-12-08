---
{
  "slug": "payment-gateway-for-saas-platforms",
  "title": "Payment gateway for SaaS platforms: separate billing from payments",
  "seoTitle": "Payment gateway for SaaS platforms: billing roles",
  "description": "Choose a payment gateway for SaaS platforms by separating software subscriptions from merchant payments, with a worked example and ownership checklist.",
  "category": "Industry",
  "market": "Global",
  "primaryKeyword": "payment gateway for SaaS platforms",
  "keywords": [
    "white-label SaaS payments",
    "embedded merchant payments",
    "SaaS subscription billing",
    "merchant payment lifecycle",
    "payment platform responsibilities"
  ],
  "coverAlt": "Navy illustration of a software subscription invoice for \u00a390 above a separate merchant payment ledger totalling \u00a3400, with distinct account-state controls.",
  "takeaways": [
    "Separate the merchant\u2019s software subscription from payments made by its customers.",
    "Define how overdue software invoices affect new sales and servicing of existing transactions.",
    "Evaluate white-label technology, acquiring agreements and operational ownership as separate parts of the proposal."
  ],
  "faq": [
    {
      "q": "Is SaaS subscription billing the same as embedded payments?",
      "a": "No. Subscription billing collects fees for the software service, while embedded merchant payments let the software\u2019s business users accept money from their own customers. They can share a user interface while retaining different contracts and operational records."
    },
    {
      "q": "What happens to merchant payments when a software invoice is overdue?",
      "a": "The outcome depends on the agreed service terms and controls. Define access to new sales, existing transaction records, refunds and support separately rather than assuming one account switch should control everything."
    },
    {
      "q": "Does white-label payment software make a SaaS platform an acquirer?",
      "a": "No. A technology licence does not by itself provide acquiring or regulatory permissions. Confirm the commercial model and responsibilities with the proposed acquiring partners and advisers."
    },
    {
      "q": "What should a SaaS platform bring to an AQ Pay demo?",
      "a": "Bring a merchant profile, a sample software invoice and a diagram of customer payment responsibilities. Include an overdue-invoice scenario so the discussion covers servicing existing payments as well as taking new ones."
    }
  ],
  "date": "2026-12-08"
}
---

A payment gateway for SaaS platforms should distinguish two relationships: the business paying to use your software, and that business accepting payments from its customers. These flows can appear inside one branded product, but they need clear ownership, separate references and deliberate rules for account changes.

For teams considering a [white-label payment gateway](/white-label-gateway), this distinction matters before discussing a launch date or transaction fee. A merchant’s unpaid software invoice should trigger an agreed commercial process; it should not accidentally erase the operational path for an existing customer refund.

This guide shows how to separate the two lifecycles and evaluate the handover between billing, payment operations and support. The example is fictional and deliberately excludes tax, processing fees and legal conclusions.

## What does a payment gateway for SaaS platforms need to support?

Start by defining the product you are selling. If your customers only pay you a subscription for software, your immediate requirement is collecting your own invoices. If your software also lets those businesses accept payments from their customers, you have a second operational flow to design.

For that second flow, identify the seller, the party contracting for acquiring, the recipient of settlement and the team responsible for customer payment questions. Do not assume that embedding checkout answers those questions or automatically grants permission to provide a regulated service.

A white-label approach can place the merchant experience under your brand. The supporting contract must still explain what the technology provider supplies and what remains with you, the merchant and acquiring partners. Keep those responsibilities explicit when comparing proposals.

Our [white-label gateway versus building your own guide](/blog/white-label-payment-gateway-vs-building-your-own) covers the wider platform decision. The narrower question here is how your software billing and merchant payment operations interact after onboarding.

## Map two lifecycles before connecting them

Write down the software subscription states your product needs: trial, active, invoice overdue, restricted and closed, for example. These are proposed product states, not a universal standard. Agree their meaning with the team responsible for customer contracts and billing.

Separately, describe the merchant payment states supplied by your chosen provider. Record how new payment acceptance, existing transaction servicing, refunds, reporting and disputes are managed. Use provider documentation rather than translating every payment event into a generic “active” flag.

Then define the allowed connection between the lifecycles. An overdue software invoice might require a reminder, a commercial review or a restriction under the agreement. Specify which action is intended and which existing servicing tasks must remain available through an appropriate channel.

| Question | Software subscription owner | Merchant payments owner |
| --- | --- | --- |
| What is being billed? | Access to the software product | The merchant’s sale to its customer |
| Which reference identifies it? | Subscription and software invoice | Order, payment and provider transaction |
| Who handles a query? | SaaS billing support | Merchant support and payment operations |
| What changes on closure? | Software access under the contract | New acceptance and existing servicing arrangements |

The same employee may hold both roles in a small company. The distinction still helps that employee avoid applying a software billing action to an unrelated customer transaction.

## Worked example: an overdue £90 invoice and £400 of sales

Imagine a fictional booking software company serving a salon. The salon owes a £90 monthly software invoice, reference SUB-9. Separately, two salon customers have completed payments of £160 and £240, references PAY-41 and PAY-42. The sales total £400 before any fees or adjustments.

The software invoice becomes overdue. This does not change the mathematical value of the two customer payments, and the £90 should not silently be subtracted from the £400 in the platform’s reporting. Any collection or deduction mechanism would need its own agreed contractual and provider arrangement.

Now the salon requests a £40 partial refund against PAY-42. The system needs a clear operational route to review and process that request, subject to the payment provider’s rules and the responsible party’s authorisation. The software billing team also needs to continue its separate process for SUB-9.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative SaaS example: a 90 pound software invoice is separate from two merchant payments totalling 400 pounds and a 40 pound refund request" viewBox="0 0 760 260" font-family="Inter, sans-serif">
<rect width="760" height="260" rx="20" fill="#0F1729"/><text x="28" y="36" fill="#F4F7FC" font-size="21">One product experience · two operational records</text><path d="M28 135H732" stroke="#AEB9CC" stroke-dasharray="6 6"/><g fill="#F4F7FC" font-size="20"><text x="28" y="82">Software invoice SUB-9</text><text x="535" y="82" fill="#E6C27A">£90 overdue</text><text x="28" y="176">PAY-41 + PAY-42</text><text x="535" y="176" fill="#3DDC97">£400 sales</text></g><g fill="#AEB9CC" font-size="16"><text x="28" y="111">Follow the software billing agreement</text><text x="28" y="207">Review £40 refund against PAY-42 through the payment servicing process</text><text x="28" y="239">Illustrative only; no automatic deduction or settlement outcome is assumed.</text></g></svg>
<figcaption>An overdue subscription and a customer refund are different cases with different evidence.</figcaption>
</figure>

If the £40 refund completes, the remaining customer payment amount is £360 across those two sales, before other adjustments. The £90 software receivable remains a separate item unless a documented transaction settles it. This is an operational example, not accounting or legal advice.

Ask the vendor to rehearse the scenario with synthetic data. Can billing staff see the overdue invoice without changing payment records? Can an authorised operator locate the refund case? If normal portal access is restricted, what approved servicing channel remains? Record the answer instead of assuming unrestricted access or a complete shutdown is always correct.

## Define restrictions by action, not one account switch

Create an action list for each proposed restriction: start a new checkout, view historical transactions, export reports, request a refund, respond to a dispute and contact support. Have the relevant commercial, risk and operational owners agree the intended treatment.

A restriction for an unpaid software invoice may have a different basis from an acquirer’s decision to suspend payment acceptance. Preserve the reason, authority and time of each decision. Do not let a routine billing reminder override a risk restriction or automatically restore processing eligibility.

Specify how the merchant is informed. The message should explain what changed, who can resolve it and which support route remains available. Avoid promising a restoration date when it depends on an acquiring partner’s decision.

Use our [white-label gateway demo checklist](/blog/white-label-payment-gateway-demo) to test the permissions behind this design. Add the overdue-invoice case to those demonstrations so your team can evaluate a meaningful business transition rather than only a happy-path login.

## Keep integration and compliance responsibilities visible

Identify which system is authoritative for software invoices and which provider supplies payment outcomes. Use distinct event references and make repeated event delivery safe for the business action involved. A repeated invoice reminder should not create a second software charge, and a repeated payment update should not create a second order.

Ask for documented handling of delayed events and conflicting states. If your billing tool says the subscription is closed while a refund is pending, the application needs a visible exception and an owner. Silent overwriting makes the next support conversation harder.

The PCI Security Standards Council’s [third-party service provider guidance](https://www.pcisecuritystandards.org/faqs/1312/) explains that using a provider does not remove the need to manage the relevant compliance responsibilities. Request evidence for the services in scope and agree which obligations remain with each party, working with your assessor and acquiring partners as appropriate.

The [developer overview](/developers) is a starting point for API, event and environment questions. Use the actual integration scope to determine responsibilities; a branded interface does not establish where sensitive payment data travels.

## Compare commercial scope before launch

Ask the proposed technology partner to distinguish software licensing, connector work, support and usage charges. Separately obtain the relevant acquiring and settlement terms. Model your own merchant pricing using clearly stated assumptions, rather than treating an illustrative fee schedule as a binding quote.

Before launch, complete this checklist:

1. Document who sells the software and who sells the underlying goods or services.
2. Keep software invoice references separate from merchant payment references.
3. Define the effect of each restriction on new sales and existing servicing.
4. Name the owners of refunds, disputes, invoice collection and account closure.
5. Rehearse one overdue subscription with a pending customer payment issue.
6. Record contract, integration and approval dependencies still outstanding.

AQ Pay’s white-label offering describes branded portals, merchant management, fee schedules and invoicing. Its technology licence excludes acquiring, settlement banking, regulatory licences and underwriting decisions. AQ Pay does not hold client funds by default, and acquiring partners determine acceptance.

For the next step, explore [AQ Pay’s white-label payment platform](/white-label-gateway) and [book a SaaS payment requirements demo](/book-a-demo). Bring your software billing states and the overdue-invoice scenario so the discussion covers both revenue collection and merchant servicing.
