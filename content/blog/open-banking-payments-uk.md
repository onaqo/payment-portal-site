---
{
  "title": "Open banking payments UK: test the refund before launch",
  "seoTitle": "Open banking payments UK: test the refund",
  "description": "Evaluate open banking payments UK merchants can offer with a worked partial-refund example, provider questions and a practical operational checklist.",
  "slug": "open-banking-payments-uk",
  "date": "2026-12-01",
  "category": "Explainers",
  "market": "UK & Europe",
  "primaryKeyword": "open banking payments UK",
  "keywords": [
    "pay by bank",
    "payment initiation services",
    "open banking refunds",
    "partial refunds",
    "merchant reconciliation"
  ],
  "coverAlt": "A navy return label shows an illustrative £120 bank payment split into a £35 refund and an £85 retained sale.",
  "takeaways": [
    "Evaluate the refund and reconciliation journey alongside the initial bank payment.",
    "Confirm which regulated provider initiates payments and which party executes refunds.",
    "Keep refund approval, submission and confirmed outcome as separate records."
  ],
  "faq": [
    {
      "q": "What is Pay by Bank?",
      "a": "It is a payment journey that can use a payment initiation provider to let a customer pay directly from a bank account with their consent. Confirm the actual provider and supported account coverage for your proposed arrangement."
    },
    {
      "q": "Can an open banking payment be partially refunded?",
      "a": "Ask your provider to demonstrate its supported partial-refund process. The original payment, refund request and refund outcome need to remain linked, and support should be able to explain the amount returned."
    },
    {
      "q": "Does returning from the banking app prove a payment succeeded?",
      "a": "Do not use the browser return alone as your fulfilment decision. Verify the documented provider status and its meaning, including what evidence of funds receipt is available."
    },
    {
      "q": "Does AQ Pay guarantee Pay by Bank availability?",
      "a": "No. Availability depends on the proposed partners, business eligibility and supported integration. Bring your requirements to a merchant services discussion to establish the arrangement."
    }
  ]
}
---

Open banking payments UK merchants offer should be evaluated beyond the bank-selection screen. A successful purchase is one part of the service. Your team also needs to return money, explain unresolved outcomes and connect each adjustment to the original order.

Before adding Pay by Bank, bring a purchase-and-return example to a [merchant services](/merchant-services) discussion. Ask the provider to show the operational journey from customer consent to refund confirmation. This guide uses a partial refund to expose responsibilities that a checkout-only demonstration can miss.

The example and checklist are planning tools. They do not establish that every provider supports the same capabilities or that any particular business will be accepted.

## Open banking payments UK: establish the provider roles

The FCA’s [guide to payment initiation services](https://www.fca.org.uk/consumers/account-information-payment-initiation-services) describes a payment initiation service provider as enabling a customer to pay a business directly from a bank account. It emphasises explicit consent and checking the provider’s regulatory status.

For your proposed arrangement, identify the legal entity providing payment initiation, the party contracting with the merchant and the account receiving funds. A technology platform, a payment initiation provider and a bank may have different responsibilities. Put those roles into the integration brief rather than assuming the brand on the checkout owns every step.

Then ask who handles refunds. Does the provider expose a supported refund operation, arrange another payment from a designated account or require a separate operational process? Establish who authorises that action and how the merchant learns its outcome.

AQ Pay provides technology and does not hold client funds by default. Confirm the actual processing partners, permissions and responsibilities before treating a proposed integration as available for production.

## Start the demo with a returned item

Consider a fictional homeware order containing a £85 lamp and a £35 accessory. The customer pays £120 through the proposed bank-payment journey and later returns the accessory. These are illustrative amounts, not transaction limits, fees or a customer case study.

The merchant approves a £35 refund. The intended commercial result is an £85 retained sale before fees or other adjustments. That arithmetic is simple, but it does not prove the money has moved. Your system needs to distinguish the approved return, the submitted refund and the confirmed refund outcome.

| Event | Record to retain | Question for the demonstration |
| --- | --- | --- |
| £120 purchase | Order and provider payment references | What verified state permits fulfilment? |
| £35 return approved | Return authorisation and approving user | Is the refund amount within the remaining refundable balance? |
| Refund submitted | Refund reference and submission time | Can a repeated request create another transfer? |
| Outcome received | Provider result and supporting reference | What does this state establish about the refund? |
| Reconciliation | Original payment and linked adjustment | Can finance explain the £85 retained sale? |

Ask operations to perform the demonstration using approved test facilities. If a particular outcome cannot be reproduced in the sandbox, record that limitation and agree how it will be verified in a controlled pilot.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative partial refund: a 120 pound purchase becomes a 35 pound refund and an 85 pound retained sale before adjustments" viewBox="0 0 760 230" font-family="Inter, sans-serif">
<rect width="760" height="230" rx="20" fill="#0F1729"/><text x="28" y="40" fill="#F4F7FC" font-size="21">One purchase · one linked partial refund</text><g font-size="31" font-weight="700"><text x="40" y="115" fill="#6E9BFF">£120 paid</text><text x="295" y="115" fill="#E6C27A">£35 refund</text><text x="550" y="115" fill="#3DDC97">£85 retained</text></g><path d="M220 105H270M490 105H525" stroke="#AEB9CC" stroke-width="2"/><g fill="#AEB9CC" font-size="15"><text x="40" y="153">Original payment record</text><text x="295" y="153">Separate refund outcome</text><text x="550" y="153">Before adjustments</text><text x="28" y="205">Illustrative commercial arithmetic; approval alone does not confirm a completed refund.</text></g></svg>
<figcaption>Link the records without collapsing refund approval and completion into one status.</figcaption>
</figure>

## Ask how the refund destination is established

Open Banking’s [payment-refund guidance](https://standards.openbanking.org.uk/customer-experience-guidelines/payment-initiation-services/payment-refunds/latest/) describes refund-account information sharing and different implementation approaches. It also addresses secure handling and appropriate retention of account details. This is a reason to ask for the provider’s actual design, not to assume a universal refund button exists.

Require the proposed workflow to explain where destination details come from and who can change them. Avoid building an informal support process that accepts replacement bank details in an unverified message. Establish the provider-approved procedure for exceptions and the checks required before a different destination is considered.

Keep sensitive account information out of general support notes where it is unnecessary. Agree which staff can access it, what they need to see and how long records are retained. Have your provider and adviser review the handling requirements for the arrangement.

The useful deliverable is a documented destination-selection process with a responsible owner. A screenshot of an outgoing payment is insufficient if nobody can explain why that account was selected.

## Test uncertainty and repeated actions

Run the £35 refund scenario again with a delayed response. The support screen should show that an outcome is unresolved and give the operator a safe next step. It should not invite another submission merely because the first request has not returned a convenient confirmation.

Ask the provider how duplicate requests are prevented and how an existing refund is located. Test a repeated button press, a refreshed browser and two staff members opening the same return. These are proposed acceptance tests; implement them using the provider’s documented controls rather than assuming a particular API behaviour.

Also rehearse a failed refund. Record whether the original request can be retried, requires investigation or needs a new authorised action. Keep the customer message aligned with the evidence. “We have requested your refund” and “your refund is confirmed” describe different facts.

Prepare those requirements alongside the [payment integration resources](/developers). The [payment gateway API integration guide](/blog/payment-gateway-api-integration) provides a broader framework for assigning ownership across the customer interface, backend and provider.

## Give finance a complete adjustment trail

Ask for sample reports before launch. Finance should be able to connect the £120 payment to the £35 refund using stable references, identify any fees separately and explain how the relevant entries appear in the receiving and paying accounts.

Do not assume the net commercial balance will appear as a single £85 bank entry. The original receipt and subsequent refund may be separate movements under the chosen arrangement. Let the provider demonstrate the actual reporting and account structure rather than designing reconciliation around an imagined statement.

Include a second partial return in the test plan. The proposed control should account for completed refunds and amounts already committed to unresolved refund requests when deciding whether another request is safe. Have operations explain how it prevents an accidental over-refund without concealing unresolved cases.

Compare commercial proposals using the same purchase-and-return pattern. Request a written explanation of payment, refund, platform and optional service charges. Avoid concluding that an account-to-account payment is free or universally cheaper from its technical description alone.

## Agree the launch evidence

Use this final checklist to make a provider comparison reviewable:

1. Identify the payment initiation provider and confirm the relevant regulatory status and service permissions.
2. Document the payment states, funds-receipt evidence and fulfilment decision.
3. Demonstrate the supported partial-refund journey and destination controls.
4. Test repeated requests, delayed outcomes and failed refunds.
5. Match the purchase and adjustments to sample reports and account entries.
6. Agree customer messages, support escalation and the owner of each unresolved case.

Keep the evidence with the proposed contract and integration brief. Launch criteria should reflect the actual customer journey and operating model, with any unsupported scenarios explicitly resolved before broader use.

Bring your purchase-and-return example to an [AQ Pay merchant services review](/merchant-services) and [book a payments demo](/book-a-demo). The next step is to establish supported capabilities and responsibilities for your business, rather than relying on a generic Pay by Bank feature list.
