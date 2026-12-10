---
{
  "slug": "white-label-payment-gateway-migration",
  "title": "White-label payment gateway migration: keep old payments serviceable",
  "seoTitle": "White-label payment gateway migration checklist",
  "description": "Plan a white-label payment gateway migration that preserves refunds, dispute cases and historical records while new payments move to the replacement.",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "white-label payment gateway migration",
  "keywords": [
    "payment gateway cutover",
    "historical payment refunds",
    "gateway migration servicing",
    "legacy payment records",
    "payment platform decommissioning"
  ],
  "coverAlt": "Navy cutover timeline separates new payment traffic from a continuing historical servicing lane carrying refund, dispute and report cases.",
  "takeaways": [
    "Moving new payment traffic does not automatically move responsibility for historical transactions.",
    "Preserve the references, access and funding arrangements needed to service old refunds and disputes.",
    "Close the old environment only against agreed evidence and contractual obligations, not a calendar date alone."
  ],
  "faq": [
    {
      "q": "Can historical payments be refunded through a new gateway?",
      "a": "Do not assume so. It depends on the original provider relationship, references, permissions and supported integration. Confirm the servicing route for each historical payment population before cutover."
    },
    {
      "q": "When can the old gateway account be closed?",
      "a": "Agree this with the relevant providers using the outstanding cases, retention requirements and contractual obligations. Moving all new sales is only one milestone and does not prove historical servicing is complete."
    },
    {
      "q": "Is token migration the same as moving payment history?",
      "a": "No. Moving usable payment credentials concerns future payment initiation, while historical records support servicing, investigation and reporting. Review both workstreams separately."
    },
    {
      "q": "Does AQ Pay guarantee that every legacy transaction can be imported?",
      "a": "No. Confirm supported connectors, reference mapping and migration scope for the actual source system. AQ Pay provides technology; provider agreements and permissions determine what servicing actions are available."
    }
  ],
  "date": "2026-12-10"
}
---

A white-label payment gateway migration needs two plans: one for sending new payments to the replacement platform and another for servicing transactions created before cutover. Historical refunds, disputes, reports and support enquiries can remain active after new traffic has moved. Preserve their operational route before retiring the old environment.

When considering a [white-label payment gateway](/white-label-gateway), ask the project team to define both milestones explicitly. “New checkout is live” means the new sales flow works. It does not establish that the old provider account can be closed or that every previous transaction can be managed through the new portal.

This guide focuses on historical servicing and decommissioning decisions. It uses a fictional case inventory and practical checks, not a universal migration timeline or a promise that any gateway can import every provider’s records.

## White-label payment gateway migration starts with two inventories

The first inventory describes future payment traffic: merchants, methods, provider connections and the scope of the new integration. The second describes existing obligations and operational records: pending refunds, open disputes, unsettled items, reporting dependencies and support cases.

Keep those inventories linked by merchant and provider, but do not confuse them. A merchant may be ready to send new sales through a replacement connection while a refund against an older payment still depends on its original provider account.

List the legal entities and agreements behind each connection. Moving software does not automatically move an acquiring agreement, a provider balance or the right to instruct a financial operation. Ask each relevant partner to confirm the supported servicing arrangement.

Our [payment tokenization guide](/blog/payment-tokenization) covers credential portability. Treat that as a related workstream: importing a token for future use is not proof that historical refunds and dispute evidence have moved with it.

## Preserve the servicing references, not just a screen image

For each historical payment population, identify the original provider transaction reference, merchant account, internal order reference, currency and relevant operation references. Retain the evidence needed to trace a case without relying on a staff member remembering the old dashboard.

Official [refund lifecycle documentation](https://docs.stripe.com/refunds) illustrates why the original transaction context matters: its refund process operates against an existing charge, sends refunds to the original payment method and distinguishes pending or failed outcomes. Those are provider-specific details, so verify the rules and supported actions for every actual connection.

A copied transaction table may help support search for a payment, but it does not necessarily carry permission to perform a refund. Ask whether the replacement platform can invoke the original provider connection, whether an authorised legacy channel remains necessary, or whether another agreed process applies.

Keep read access separate from action permissions. An operator who can view the old reference may still lack the credentials or role needed to resolve the case. Rehearse the complete authorised operation in a supported test environment.

## Build a historical servicing register

Use a case register that records the next required action and the system capable of performing it. The following table is a planning aid, not a complete retention schedule or a substitute for provider instructions.

| Case type | Evidence to preserve | Question before cutover |
| --- | --- | --- |
| Pending refund | Original payment, refund reference and latest status | Who checks completion or failure? |
| Open dispute | Provider case reference and supplied deadline | Who receives updates and submits evidence? |
| Unexplained settlement | Batch, transaction and bank references | Which report or provider response resolves it? |
| Historical support enquiry | Searchable order and payment mapping | Can support find the record after access changes? |
| Data export dependency | Fields, coverage and access controls | Can the retained record support the required task? |

Assign one accountable owner to each open case. A shared inbox can receive updates, but someone still needs to know which event changes the case status and when an escalation is necessary.

Include newly discovered historical cases after the initial snapshot. The register should not become a frozen list that misses a refund request received a day after the new checkout launches.

Use the [historical servicing register CSV](/blog/resources/historical-servicing-register.csv) as a blank planning template, keeping sensitive evidence in your approved systems.

## Worked example: new sales move, eight cases remain

Imagine a fictional PSP moving new payment traffic on Monday. At the agreed cutover snapshot, its historical register contains five pending refund cases, two open disputes and one settlement investigation. These eight cases are invented planning inputs, not customer data or a suggested tolerance for launch.

The migration owner confirms that new sales use the replacement connection. Separately, the operations owner verifies a supported servicing path for each of the eight old cases. The team retains the necessary access and records under the relevant agreements.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative gateway cutover moves new sales to the replacement while five refunds, two disputes and one settlement case continue through historical servicing" viewBox="0 0 760 250" font-family="Inter, sans-serif">
<rect width="760" height="250" rx="20" fill="#0F1729"/><text x="28" y="37" fill="#F4F7FC" font-size="21">Cutover changes new traffic, not the facts of old cases</text><path d="M230 58V216" stroke="#E6C27A" stroke-dasharray="5 6" stroke-width="2"/><path d="M28 92H710" stroke="#3DDC97" stroke-width="4"/><path d="M28 167H710" stroke="#6E9BFF" stroke-width="4"/><g fill="#0F1729"><rect x="270" y="64" width="430" height="50"/><rect x="270" y="138" width="430" height="61"/></g><g fill="#F4F7FC" font-size="19"><text x="28" y="77">New sales</text><text x="285" y="96">Replacement platform</text><text x="28" y="151">Old cases</text><text x="285" y="164">5 refunds · 2 disputes · 1 investigation</text></g><text x="285" y="189" fill="#AEB9CC" font-size="14">Keep agreed servicing and evidence available</text><text x="28" y="232" fill="#AEB9CC" font-size="14">Illustrative case counts; closure depends on evidence and applicable obligations.</text></svg>
<figcaption>Two parallel workstreams prevent the new checkout milestone from hiding unfinished servicing.</figcaption>
</figure>

During the week, three refunds reach a confirmed completed state and the settlement investigation is resolved. Four cases from the original snapshot remain: two refunds and two disputes. That reduction is supported by case evidence, not inferred from the fact that no new payments use the old route.

Now suppose another customer requests a refund against an older sale. Add the case to the historical register and use the agreed original-transaction servicing path. Do not create a new charge or an unrelated payment merely to make the new system’s numbers look complete.

Before taking action on a payment that also has a dispute, check the provider’s current guidance and case state. The refund documentation cited above includes a scenario where a disputed charge with a pending refund needs different handling to avoid duplicate reimbursement. Your actual provider’s rules determine the permitted response.

## Test the handover between old and new operations

Give support a historical order reference without telling the agent which system contains it. Ask them to locate the payment, identify the correct servicing owner and explain the current status using retained evidence. Record any missing reference or access dependency.

Then test a late provider notification. The receiving process should associate it with the original case and avoid repeating a completed business action. Agree how updates reach the register if the old dashboard is no longer the main workspace.

Ask finance to reproduce a historical report and connect its references to the retained records. Our [payment reconciliation guide](/blog/payment-reconciliation) provides a framework for owning unresolved differences. A migration should not silently reset those exceptions to “matched”.

Use the [developer overview](/developers) to prepare questions about connector scope, event delivery and record mapping. Include data-access controls and the removal of unnecessary credentials in the plan rather than leaving every old administrator account active indefinitely.

## Agree the old environment’s closure criteria

Define decommissioning criteria with the relevant providers, operations owners and advisers. Some historical obligations may require retained records or a servicing channel beyond the initial cutover period. Do not invent a universal number of days after which everything can be deleted.

Before closing or reducing the old service, confirm:

1. New traffic uses the intended connections and rollback decisions are documented.
2. Historical cases have known states, owners and supported servicing paths.
3. Required reports and evidence can be retrieved under appropriate controls.
4. Provider notices and late events still reach an accountable team.
5. Funding, access, retention and closure obligations have been reviewed against the actual agreements.
6. The responsible owners have recorded what is being retired and what remains available.

AQ Pay provides technology and does not hold client funds by default. Its white-label licence does not include acquiring, settlement banking or regulatory licences. Migration scope and partner acceptance must be agreed for the actual systems and relationships involved.

For the next step, explore [AQ Pay’s white-label payment platform](/white-label-gateway) and [book a gateway migration discussion](/book-a-demo). Bring both the new-traffic inventory and the historical servicing register so the project plan covers the full transition.
