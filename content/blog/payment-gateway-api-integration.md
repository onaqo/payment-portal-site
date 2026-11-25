---
{
  "title": "Payment gateway API integration: choose your card-data boundary",
  "seoTitle": "Payment gateway API integration: choose your flow",
  "description": "Plan your payment gateway API integration with a checkout comparison, a worked order example and a practical checklist for ownership and launch.",
  "slug": "payment-gateway-api-integration",
  "date": "2026-11-25",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "payment gateway API integration",
  "keywords": [
    "hosted checkout",
    "embedded payment form",
    "server-to-server payments",
    "payment integration checklist",
    "card data flow"
  ],
  "coverAlt": "A navy architecture drawing separates a merchant order for £64 from provider-hosted card fields, with an order reference crossing the boundary.",
  "takeaways": [
    "Choose the card-data collection boundary before choosing the checkout layout.",
    "Hosted checkout still needs order creation, payment confirmation and operational ownership.",
    "Confirm the exact implementation and assessment requirements with your provider and acquirer before launch."
  ],
  "faq": [
    {
      "q": "Does hosted checkout use a payment gateway API?",
      "a": "It can. A common design uses a server-side API to create a checkout session, then sends the shopper to the provider-hosted page. Hosting the form elsewhere does not remove your order-management integration."
    },
    {
      "q": "Is embedded checkout automatically eligible for SAQ A?",
      "a": "No. Eligibility depends on the actual implementation and all applicable criteria, including the origin of payment-page elements and the relevant script-attack criterion. Confirm the appropriate assessment with your acquirer or other compliance-accepting entity."
    },
    {
      "q": "Does server-to-server integration mean my server receives card numbers?",
      "a": "Not necessarily. Your server may send an order reference or a provider-issued payment reference without receiving raw card details. Ask for a data-flow diagram showing the actual fields and destinations."
    },
    {
      "q": "What should we prepare before discussing an AQ Pay integration?",
      "a": "Bring your checkout journey, markets, required payment methods and an order-to-refund example. Include the team responsible for each step so the discussion can establish supported capabilities and remaining dependencies."
    }
  ]
}
---

Payment gateway API integration starts with a design decision: where will the customer enter card details, and which systems can receive them? Choosing that boundary early makes the later choices about branding, development effort and operational responsibility much clearer.

A hosted payment page can still use a server-side API. An embedded form can keep card fields with a provider. A server-to-server connection can send payment references rather than raw card numbers. These labels describe different parts of the journey, so treating them as three mutually exclusive products can lead to a poor specification.

Use this guide to prepare an integration brief for your engineering, operations and commercial teams. Start with [AQ Pay’s payment integration resources](/developers), then confirm which checkout patterns and payment methods are supported for your proposed arrangement. The comparison below is a planning framework, not a claim that every provider offers every configuration.

## Payment gateway API integration: compare the data paths

Separate the customer interface from the backend connection. The first decides who supplies the fields; the second decides how your application creates and manages payment requests.

| Design | Where the shopper enters card details | What your team should establish |
| --- | --- | --- |
| Hosted redirect | On a provider-hosted payment page | Session creation, branding limits, return behaviour and payment confirmation |
| Embedded provider form | In provider-supplied fields inside your checkout | Field origins, supported customisation and responsibilities for the surrounding page |
| Custom interface using provider components | In components supplied under a particular integration contract | Exactly which fields and scripts are provider-controlled, and which data reaches your code |
| Direct collection by your application | In fields whose card data enters your application’s systems | A justified business requirement and a separately assessed security and compliance scope |

Do not infer the last row from the phrase “API integration”. Ask the provider to trace one card entry through the browser, network request and receiving service. A polished checkout screenshot cannot establish that path.

For a branded platform, the [white-label payment gateway](/white-label-gateway) discussion should include who maintains the checkout, who releases changes and which merchant settings can alter its behaviour. Branding and data handling need separate answers.

## Draw the boundary before estimating the build

Prepare a diagram with three areas: your customer-facing website, your backend and the payment provider. Annotate every arrow with the fields it carries. Include monitoring and customer-support tools; those are easy to omit from an architecture sketch.

A common hosted design creates a session through the backend and redirects the shopper to a provider URL. The provider’s [official hosted-checkout flow documentation](https://docs.stripe.com/payments/checkout/how-checkout-works?payment-ui=stripe-hosted) illustrates this pattern, including a completion event used by the application. Treat it as an example architecture, not an interchangeable API specification.

For your own design, record the approved integration version, the environment and the identifiers connecting an order to its payment. Keep privileged credentials on the backend and follow the chosen provider’s rules for browser-safe configuration. Avoid copying unrestricted request payloads into logs, session replay or support tickets.

<figure>
<svg role="img" aria-label="Illustrative hosted checkout boundary: merchant systems send order details, while the shopper enters card details at the provider" viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg">
<rect width="760" height="290" rx="20" fill="#0F1729"/>
<g font-family="Inter, sans-serif"><text x="28" y="38" fill="#F4F7FC" font-size="20" font-weight="700">Separate the order from card collection</text><rect x="28" y="68" width="290" height="165" rx="16" fill="none" stroke="#6E9BFF"/><text x="48" y="101" fill="#6E9BFF" font-size="17">MERCHANT SYSTEMS</text><text x="48" y="137" fill="#F4F7FC" font-size="21">Order A640 · £64</text><text x="48" y="173" fill="#AEB9CC" font-size="15">Basket, amount, order reference</text><text x="48" y="205" fill="#AEB9CC" font-size="15">Payment status stored separately</text><path d="M330 127H424M414 120L424 127L414 134" fill="none" stroke="#E6C27A" stroke-width="3"/><text x="335" y="110" fill="#E6C27A" font-size="12">Session</text><rect x="440" y="68" width="292" height="165" rx="16" fill="none" stroke="#3DDC97"/><text x="460" y="101" fill="#3DDC97" font-size="17">PROVIDER CHECKOUT</text><text x="460" y="137" fill="#F4F7FC" font-size="21">Card fields live here</text><text x="460" y="173" fill="#AEB9CC" font-size="15">Shopper enters details directly</text><text x="460" y="205" fill="#AEB9CC" font-size="15">Provider handles payment step</text><text x="28" y="267" fill="#AEB9CC" font-size="14">Illustrative architecture; confirm the actual supported data flow before launch.</text></g>
</svg>
<figcaption>The order record and the card-collection interface have different owners in this illustrative hosted flow.</figcaption>
</figure>

## Check the exact embedded implementation

PCI SSC’s [guidance on iframe payment pages](https://www.pcisecuritystandards.org/faqs/1438/) explains that SAQ A eligibility requires the relevant payment-page elements to originate directly from a validated provider. Card-capture elements must stay within the provider iframe; unrelated surrounding website content is treated differently. All other eligibility criteria still apply.

That makes apparently small design requests important. Before replacing a supplied field, introducing an extra card-entry step or changing how the form loads, have the integration owner assess whether the agreed boundary changes. Request evidence for the implementation you will actually deploy.

There is also a separate point about the enclosing website. PCI SSC’s [SAQ A script-attack clarification](https://www.pcisecuritystandards.org/faqs/1588/) distinguishes embedded payment forms from redirects. For embedded forms, the relevant eligibility criterion can be addressed through protective techniques or confirmation from the compliant provider about its solution when correctly implemented. Discuss your approach and the appropriate questionnaire with your acquirer or other compliance-accepting entity.

A provider-hosted checkout does not mean your website has no responsibilities. Keep an owner for checkout configuration and changes, and retain the implementation instructions that support your assessment.

## Follow one illustrative £64 order

Suppose a merchant sells an item for £60 with £4 delivery. These are invented planning figures, not a customer result. The team chooses a hosted redirect and calls the order A640.

First, the merchant backend calculates £64 from its trusted basket and delivery rules. The integration brief should say what happens if the shopper changes delivery after a session is created: expire or replace the session according to the provider’s supported behaviour, and retain the link between the old and new references.

Second, the backend requests the checkout session for the agreed amount and currency. The shopper follows the returned checkout URL and enters card details there. In this proposed design, the merchant’s order record contains references and status, rather than the card number.

Third, define the evidence required before releasing the item. A shopper’s return to the website is a navigation event; it should not alone authorise fulfilment. The receiving backend should validate provider messages using the documented mechanism and check the payment against A640, £64 and the intended currency. Authentication and payment outcome also need separate interpretation, as explained in the [3D Secure 2 payment-status guide](/blog/3d-secure-2).

Finally, ask operations to locate A640 and prepare a refund in the test environment. Can they identify the correct payment without requesting card details from the customer? Can finance connect the same reference to the provider report? Those questions test whether the architecture serves the business beyond the payment button.

## Assign ownership before the first production payment

Use the following checklist as an agenda for a launch review. For each item, record an owner, evidence and any unresolved dependency.

1. **Commercial readiness:** confirm the merchant, market, currencies and payment methods permitted by the proposed arrangement. Technical completion does not guarantee acquirer approval.
2. **Data boundary:** identify every card-entry field and destination. Review analytics, error reporting and support tooling against that intended flow.
3. **Session lifecycle:** test changed baskets, expired sessions, cancellation and returning to an earlier checkout tab. Decide what the customer sees in each case.
4. **Confirmation ownership:** establish who validates provider notifications, reconciles ambiguous outcomes and prevents an order from being fulfilled twice.
5. **Customer experience:** test keyboard access, narrow screens, visible errors and the journey back from an authentication step. Include an unavailable payment method.
6. **Operations access:** verify that authorised staff can locate transactions, investigate a mismatch and perform supported refunds with an appropriate audit trail.
7. **Release ownership:** document who rotates credentials, updates the integration, reviews checkout script changes and contacts the provider during an incident.

Keep production activation as a separate checkpoint. A successful sandbox purchase demonstrates a particular test path; it does not establish commercial acceptance, settlement arrangements or the behaviour of every live payment method.

## Choose the smallest design that meets the requirement

Write down the reason for each custom element. If the requirement is a branded confirmation page, establish whether that actually requires custom card collection. If it is a particular wallet or subscription flow, check its supported integration pattern before promising the interface.

The best brief names the customer journey, the data boundary, the operational owner and the evidence required to launch. It also records exclusions, so later requests trigger a deliberate review instead of quietly expanding the integration.

AQ Pay is a technology provider and does not hold client funds by default; acquiring and acceptance decisions remain with the relevant providers. Take your proposed flow to [AQ Pay’s developer resources](/developers), then [book an integration demo](/book-a-demo) with your order example and ownership checklist to discuss the supported implementation.
