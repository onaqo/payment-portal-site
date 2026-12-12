---
{
  "slug": "pci-dss-4-0-compliance",
  "title": "PCI DSS 4.0 compliance: check who owns each control",
  "seoTitle": "PCI DSS 4.0 compliance: responsibility checks",
  "description": "Plan PCI DSS 4.0 compliance using current v4.0.1 documents, service scope and control ownership, with a practical evidence review for payment teams.",
  "date": "2026-12-12",
  "category": "Compliance",
  "market": "Global",
  "primaryKeyword": "PCI DSS 4.0 compliance",
  "keywords": [
    "PCI DSS v4.0.1",
    "third-party service providers",
    "PCI responsibility matrix",
    "Attestation of Compliance",
    "payment security scope"
  ],
  "coverAlt": "Navy control ownership board shows three operating tasks labelled access, evidence and handoff, with merchant and reviewer assignments and one open question.",
  "takeaways": [
    "Use current assessment documents rather than treating an old version label as sufficient.",
    "Match provider evidence to the actual service and deployment you use.",
    "Assign shared controls to named operating owners and evidence sources."
  ],
  "faq": [
    {
      "q": "Is PCI DSS 4.0 still the version to use?",
      "a": "PCI SSC retired v4.0 on 31 December 2024. Its document library lists v4.0.1; confirm the current standard and assessment documents with your acquirer or assessor."
    },
    {
      "q": "Does using a compliant provider make my business compliant?",
      "a": "No. Your own scope, applicable responsibilities and evidence still need assessment. Provider evidence must cover the services and controls you rely on."
    },
    {
      "q": "What is a PCI responsibility matrix?",
      "a": "It records which applicable responsibilities belong to your organisation, a provider or both. Add operational owners and evidence references so shared responsibilities can actually be checked."
    },
    {
      "q": "Is this checklist a PCI assessment?",
      "a": "No. It is a procurement and preparation aid, not a complete control checklist or a compliance determination. Agree validation requirements with your acquirer or qualified assessor."
    }
  ]
}
---

PCI DSS 4.0 compliance starts with understanding your payment environment and who performs each applicable security responsibility. For a current review, use PCI DSS v4.0.1 documents rather than relying on the older search term. A provider’s compliance statement does not automatically cover your business, your configuration or every service sold under its brand.

For teams selecting a gateway or changing an integration, the useful procurement question is simple: which controls will we operate, which will the provider operate, and what evidence supports each answer? AQ Pay’s [payment developer overview](/developers) is a starting point for discussing the proposed integration and its data boundaries.

This guide offers a practical evidence review, not a full PCI assessment. Confirm the applicable validation route, scope and submission requirements with your acquirer or qualified assessor. Treat unresolved responsibilities as work to clarify before relying on the arrangement.

## PCI DSS 4.0 compliance: start with the correct version

The PCI Security Standards Council published v4.0.1 as a limited revision and retired v4.0 on 31 December 2024. Its [v4.0.1 publication announcement](https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1) explains that transition. Do not circulate a historical implementation checklist as though it were the current assessment document.

Record the version used by each document in your review. A vendor questionnaire, contract appendix and assessment evidence may have been prepared at different times. Ask what has changed and obtain clarification where the documents refer to different services or assumptions.

Avoid treating a calendar milestone as proof that work is complete. Your review should establish what applies to the live environment and what is actually operating. Keep historical records for context, but clearly identify the evidence relied on for the present decision.

## Describe the service before collecting certificates

Write a short service description in language both engineering and procurement understand. Identify the integration method, production environment, administrative access and the parties handling account data. Include any support access that could affect the environment, rather than limiting the description to the checkout screen.

Our [payment gateway API integration guide](/blog/payment-gateway-api-integration) explains why the card-data boundary should be established before implementation. Reuse the agreed architecture diagram in the compliance discussion, then check that the reviewed service matches the planned deployment.

Ask whether optional products are inside the evidence scope. A provider may offer several services, but the document supplied for one should not be assumed to cover another. Record the provider’s legal entity and service name exactly enough to resolve that question.

The [PCI SSC guidance on third-party service providers](https://www.pcisecuritystandards.org/faqs/1312/) explains that using a provider does not remove the customer’s responsibilities. It also makes clear that missing evidence for outsourced applicable requirements can affect the customer’s assessment. Procurement should therefore collect usable evidence, not just a badge or marketing statement.

## What should the evidence review contain?

Start with the provider’s relevant Attestation of Compliance and the explanation of service scope. An Attestation of Compliance, often shortened to AOC, documents assessment information and status; read the details rather than checking only its title. Ask your assessor which additional evidence is needed for your circumstances.

Match that information to the contracted service and the responsibilities allocated between the parties. If the evidence is incomplete or unclear, record a specific question and an owner. Do not silently change an unanswered item to “covered” because implementation is under time pressure.

| Review question | Useful record | Decision it supports |
| --- | --- | --- |
| Which service is covered? | Service description and evidence scope | Whether the document is relevant |
| Which environment is planned? | Agreed deployment diagram | Whether assumptions match implementation |
| Who operates each task? | Responsibility allocation | Whether ownership is explicit |
| How is performance checked? | Evidence reference and review owner | Whether the claim can be examined |
| What remains unresolved? | Open question with next action | Whether reliance is premature |

This table is an organisational aid, not a replacement for the standard. Your assessor may require a different structure or more detailed evidence. Preserve the link between the source document and the decision so a later reviewer can understand what was checked.

## Worked example: three tasks, one ownership gap

Consider a fictional merchant using a hosted payment service. Its project team creates three illustrative operating tasks: reviewing access to its own portal accounts, obtaining evidence about the provider’s service, and agreeing the handling of security incidents across both organisations. These are discussion examples, not a complete mapping of PCI requirements.

The merchant assigns portal access review to its operations lead. Procurement obtains the provider’s relevant evidence and asks security to review the scope. The incident handoff initially has two team names but no agreed contact path or evidence reference. The team records that third task as unresolved rather than treating two names as shared accountability.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative ownership review: portal access assigned, provider evidence assigned, incident handoff unresolved" viewBox="0 0 760 245" font-family="Inter, sans-serif"><rect width="760" height="245" rx="18" fill="#0F1729"/><g font-size="18" fill="#F4F7FC"><text x="28" y="38">Three operating tasks · one open handoff</text><text x="28" y="87">Portal access review</text><text x="28" y="137">Provider evidence review</text><text x="28" y="187">Incident handoff</text></g><g font-size="16"><text x="410" y="87" fill="#3DDC97">Merchant owner assigned</text><text x="410" y="137" fill="#6E9BFF">Security reviewer assigned</text><text x="410" y="187" fill="#E6C27A">Shared · clarification needed</text></g><text x="28" y="222" font-size="13" fill="#AEB9CC">Illustrative tasks only; not a complete PCI control assessment.</text></svg>
<figcaption>Shared responsibility needs an explicit handoff, not just two organisation names.</figcaption>
</figure>

To close the gap, the parties agree the first contact, escalation route and records retained after an incident exercise. The assessor still determines whether the applicable requirements are met. The project team’s contribution is a traceable operating agreement instead of an unsupported green status.

## Follow responsibility through additional providers

A payment technology supplier may depend on other organisations. Ask how those dependencies affect the service you purchase and which party provides the evidence you need. Do not assume that a subcontractor’s name alone explains the division of responsibilities.

The Council’s [November 2026 service-provider guidance announcement](https://blog.pcisecuritystandards.org/pci-ssc-publishes-new-guidance-on-understanding-pci-dss-third-party-service-providers) specifically highlights nested providers and responsibility flows. Use that topic to frame questions about your arrangement; it is not evidence that any particular supplier meets your requirements.

For a [white-label payment gateway](/white-label-gateway), also distinguish branding from operating responsibility. Your logo on a portal does not establish who administers infrastructure, reviews your users or responds to a reported issue. Agree those responsibilities in the implementation and commercial discussions.

## Keep the review useful after launch

Make the evidence register part of change management. When the integration, service scope or administrative model changes, ask whether the prior conclusions still apply. Set review ownership and follow-up dates that fit your applicable requirements and contractual obligations.

Give unresolved questions a clear next action. “Awaiting provider response about environment coverage” is more useful than “PCI pending”. It identifies the missing evidence and helps prevent a procurement assumption from becoming an operational dependency.

Before approval, confirm the service scope, document versions, owner allocation, evidence references and open questions with the appropriate reviewer. AQ Pay supplies technology and does not hold client funds by default; acquiring approvals remain separate. Explore the [developer integration options](/developers) and [book a technical scope discussion](/book-a-demo) with your architecture and responsibility questions.
