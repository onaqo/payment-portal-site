---
{
  "title": "Marketplace payments split payouts: who funds a seller refund?",
  "seoTitle": "Marketplace payments split payouts: refund funding",
  "description": "Plan marketplace payments split payouts with a two-seller refund example, a clear allocation table and questions about payout eligibility and funding.",
  "slug": "marketplace-payments-split-payouts",
  "date": "2026-12-06",
  "category": "Industry",
  "market": "Global",
  "primaryKeyword": "marketplace payments split payouts",
  "keywords": [
    "marketplace refunds",
    "seller payouts",
    "split payments",
    "platform commission",
    "seller balances"
  ],
  "coverAlt": "A navy two-seller basket shows a £100 sale allocated as £54 to seller A, £36 to seller B and £10 commission, with a £40 return linked to seller B.",
  "takeaways": [
    "Separate the customer payment, seller allocation and external payout in your operating model.",
    "Define who funds a refund after a seller has already been paid.",
    "Test partial refunds and commission adjustments against the original basket lines."
  ],
  "faq": [
    {
      "q": "Are split payments the same as seller payouts?",
      "a": "No. A split can allocate a transaction across provider balances, while a payout moves funds to an external destination under the chosen arrangement. Ask your provider to demonstrate both records and their status changes."
    },
    {
      "q": "Does refunding a buyer automatically recover seller funds?",
      "a": "Do not assume it does. The provider’s flow and the marketplace agreement determine how seller allocations, transfers and commissions are adjusted. Verify those actions separately."
    },
    {
      "q": "Who pays if a seller has insufficient funds for a refund?",
      "a": "That responsibility depends on the contracted model. Establish the funding source, recovery process and exception owner before allowing payouts."
    },
    {
      "q": "Can AQ Pay provide a marketplace arrangement for any business?",
      "a": "Availability depends on the proposed partners, market and seller eligibility. AQ Pay provides technology; the relevant providers decide acceptance and the supported flow."
    }
  ]
}
---

Marketplace payments split payouts need an operating plan for the day after a successful sale. A customer can return one seller’s item after that seller has already received a payout. The platform then has to explain the customer refund, the seller adjustment and the treatment of its own commission.

Start a [marketplace payment solutions](/industries) discussion with a two-seller basket and a partial return. Ask the proposed provider to show which records change, who supplies the refund funds and what happens when recovery from the seller is incomplete. This is more revealing than a demonstration that only divides a successful payment.

The model below is illustrative. It does not prescribe a legal funds flow or claim that every provider offers the same capabilities. Confirm the contractual and regulatory arrangement with the relevant providers and adviser before implementation.

## Marketplace payments split payouts: define three separate events

Keep the buyer’s payment, the allocation between participants and the external payout as distinct events. Your business can agree how proceeds should be allocated without every recipient being eligible for immediate payout.

Official [marketplace split-transaction documentation](https://docs.adyen.com/marketplaces/split-transactions) shows one implementation in which payments, captures and refunds carry instructions for booking funds to balance accounts. It also describes default treatment when instructions are absent. That illustrates why a platform must understand its provider’s exact behaviour rather than treating “split payments” as a complete specification.

For your design, document what happens if an account identifier is missing, a seller cannot receive funds or a split instruction is rejected. Ask for the resulting transaction records and alerts. Avoid silently treating a default allocation as proof that the intended sellers were credited.

| Event | Business question | Evidence to retain |
| --- | --- | --- |
| Buyer payment | What did the customer pay for? | Order lines and payment reference |
| Seller allocation | How are proceeds and commission assigned? | Split instructions and provider booking records |
| External payout | What was sent to the seller’s destination? | Payout reference and confirmed outcome |
| Partial refund | Which original lines are being reversed? | Refund and allocation-adjustment records |

Use consistent identifiers across those records. Support should not need to reconstruct a basket from separate screenshots when a buyer asks about one item.

## Work through a two-seller basket

Imagine a fictional marketplace where a customer pays £100: £60 for seller A’s item and £40 for seller B’s item. The marketplace charges each seller a 10 percent commission in this simplified example. These amounts and terms are invented, not AQ Pay pricing or customer results.

Before processing fees, taxes or other adjustments, seller A’s allocation is £54, seller B’s is £36 and platform commission is £10. The three allocations sum to the £100 payment. Keep excluded costs explicit so the demonstration does not imply that this simplified total is a complete accounting statement.

Now the buyer returns seller B’s entire £40 item. Assume the example marketplace’s policy reverses the related commission as well. The commercial adjustment is £36 against seller B’s allocation and £4 against the platform’s commission, producing the £40 customer refund. Seller A’s £54 allocation remains unchanged.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative 40 pound refund is funded commercially by reversing 36 pounds from seller B and 4 pounds of platform commission" viewBox="0 0 760 230" font-family="Inter, sans-serif">
<rect width="760" height="230" rx="20" fill="#0F1729"/><text x="28" y="40" fill="#F4F7FC" font-size="21">Return seller B’s £40 item</text><g font-size="27" font-weight="700"><text x="30" y="111" fill="#6E9BFF">£36 seller B</text><text x="290" y="111" fill="#E6C27A">£4 commission</text><text x="570" y="111" fill="#3DDC97">£40 refund</text></g><g fill="#AEB9CC" font-size="19"><text x="245" y="111">+</text><text x="530" y="111">=</text></g><text x="30" y="157" fill="#AEB9CC" font-size="16">Seller A’s allocation is unaffected in this example.</text><text x="30" y="204" fill="#AEB9CC" font-size="14">Illustrative commercial allocation; actual cash funding and recovery require a separate plan.</text></svg>
<figcaption>Reverse the affected basket line and its agreed commission treatment, rather than spreading every refund across all sellers.</figcaption>
</figure>

A proportional reversal of the whole basket would produce a different result and could incorrectly affect seller A. The original line-level allocation therefore needs to remain available when the refund is requested.

Recalculate the example under your real policy. Commission may be retained, reversed or adjusted differently under the agreement. Processing fees and tax treatment also need separate confirmation. Do not let an API default decide a commercial policy that the business has never agreed.

## Ask what changes after seller B has been paid

The £36 seller adjustment is an accounting instruction, not proof that £36 is available to fund an outgoing refund. If seller B has already received its external payout, the platform needs a documented funding and recovery arrangement.

Ask who supplies the immediate funds, what account is debited and what happens if the seller cannot repay. Identify any agreed reserves, future-balance offsets or other recovery mechanism and their conditions. Have the provider and adviser review the permissions and contractual basis instead of improvising collection activity.

Official [platform charge and transfer documentation](https://docs.stripe.com/connect/separate-charges-and-transfers) describes a model with charges on a platform account and transfers to connected accounts. This is another reason to ask about the chosen architecture: a transfer record and the original customer charge are separate objects, and their servicing must be understood in that model.

Request a demonstration with insufficient seller funds using approved test facilities. The useful outcome is an explained exception with an owner, not a dashboard that merely displays a negative number.

## Connect seller eligibility to payout decisions

Define which provider-confirmed capabilities and business conditions permit a seller to receive allocations or payouts. Ask how onboarding, verification updates and destination changes affect those permissions. A completed registration form should not be treated as equivalent to every payment capability being enabled.

Specify what happens to already allocated funds when a capability changes. Who investigates, what does the seller see and how are pending customer refunds handled? Keep these questions separate from the customer’s order status so a seller-operating issue does not silently alter the buyer’s record.

For a branded platform, discuss these requirements alongside the [white-label payment gateway](/white-label-gateway) operating model. Branding does not determine which entity holds funds, approves sellers or bears losses. Record those responsibilities explicitly.

AQ Pay provides technology and does not hold client funds by default. Relevant partners decide acceptance and supported capabilities; a proposed dashboard alone does not establish a permitted marketplace funds flow.

## Give finance a complete seller statement

For each basket, finance should be able to trace the buyer payment to seller allocations, platform commission, fees, adjustments and external payouts. Ask the provider to demonstrate the report fields connecting those events.

In the example, seller B’s statement should explain the original £36 allocation and its subsequent adjustment, while the platform’s statement explains the £4 commission reversal. The buyer sees a £40 refund. Those views describe different parts of the same event and should reconcile without being identical.

Test repeated notifications and repeated refund requests separately from genuinely separate refunds. Retain stable provider references and an audit trail of approved adjustments. Do not erase the original allocation when correcting it; preserve the sequence needed to explain the balance.

The [bank-payment refund guide](/blog/open-banking-payments-uk) covers general distinctions between refund approval and confirmed outcome. Apply the same clarity here, while separately verifying the marketplace-specific allocation and recovery steps.

## Make the refund scenario a launch gate

Use this checklist during the provider review:

1. Reconcile the original payment to every seller allocation and commission line.
2. Demonstrate a refund affecting only one seller’s item.
3. Verify the agreed treatment of commission and processing costs.
4. Repeat the scenario after external payout and with insufficient seller funds.
5. Check eligibility changes, duplicate requests and delayed outcomes.
6. Produce statements that explain the buyer, seller and platform positions.

Assign each unresolved result an owner and required evidence. Keep pilot scope limited to the flows actually demonstrated, and agree how operations pauses new activity while preserving access to existing transactions.

Bring your two-seller example to an [AQ Pay marketplace payments review](/industries) and [book a payments demo](/book-a-demo) to establish the proposed architecture, funding responsibilities and supported servicing process.
