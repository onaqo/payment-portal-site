---
{
  "slug": "approval-rate-optimization",
  "title": "Approval rate optimization: check the traffic mix before changing routes",
  "seoTitle": "Approval rate optimization: compare like with like",
  "description": "Improve approval rate optimization with a worked traffic-mix example, clear metric definitions and a practical checklist for comparing payment cohorts.",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "approval rate optimization",
  "keywords": [
    "payment approval rate",
    "authorisation rate analysis",
    "payment cohort analysis",
    "first attempt approval",
    "payment traffic mix"
  ],
  "coverAlt": "Navy paired stacked bars show an illustrative traffic mix changing from 90 percent group A to 50 percent group A, with aggregate approval falling from 87 to 75 percent.",
  "takeaways": [
    "Define the denominator and outcome before comparing approval rates.",
    "A changing traffic mix can move the overall percentage even when each group performs identically.",
    "Use comparable groups and operational guardrails before changing routing or retry policy."
  ],
  "faq": [
    {
      "q": "What is approval rate optimization?",
      "a": "It is the work of understanding and improving legitimate payment approvals using reliable measurements and appropriate operational changes. Start by defining which attempts or orders are counted and which outcome qualifies as approved."
    },
    {
      "q": "Why can the total approval rate fall when each segment is unchanged?",
      "a": "The overall rate is weighted by the number of records in each segment. If a larger share of traffic moves into a lower-approval group, the aggregate can fall without either group becoming worse."
    },
    {
      "q": "Should retries be included in approval reporting?",
      "a": "Show them explicitly rather than mixing them invisibly into a metric. Report first-attempt performance and later outcomes for a defined order population, with a stated observation window."
    },
    {
      "q": "Can a higher authorisation rate prove higher settled revenue?",
      "a": "No. Authorisation, capture, settlement and later losses are different observations. Check the relevant downstream outcomes before claiming a commercial improvement."
    }
  ],
  "date": "2026-12-11"
}
---

Approval rate optimization starts with a trustworthy comparison. Before changing payment routes, confirm what the metric counts and whether the traffic being compared is similar. A lower overall approval percentage can reflect a different customer mix even when the underlying groups perform exactly as before.

For teams using a [payment orchestration platform](/payment-orchestration), this matters because routing decisions can be made quickly while measurement errors remain hidden. Changing a provider connection in response to the wrong explanation can create extra work without addressing the actual cause of the headline movement.

This guide uses an original, illustrative traffic-mix example to show how to investigate the number. It does not propose a universal approval benchmark, claim a provider is better or recommend retrying transactions outside the relevant provider and scheme rules.

## Approval rate optimization needs a defined denominator

Write the metric as a sentence before plotting it. For example: approved first authorisation attempts divided by all first authorisation attempts submitted in a specified population. State what counts as an attempt, which statuses qualify and how unresolved results are handled.

An order-level measure answers a different question: how many distinct orders in the population reached the chosen outcome within a defined period? If some orders have several attempts, an attempt-based denominator and an order-based denominator will not mean the same thing.

Official [payment analytics metric definitions](https://docs.optimizedpayments.com/harmonize/metrics) distinguish order approval measures from attempt and retry measures. Use that distinction as a prompt to inspect your own provider’s definitions. Do not assume two dashboards use the same denominator because both display an “approval rate”.

Keep authentication, authorisation, capture and settlement separate in the analysis. A customer passing an authentication step is not itself evidence of an authorised payment, and an authorisation is not evidence that the full amount has settled.

## Segment before explaining a change

Choose dimensions that help explain your actual business, such as merchant, payment method, customer market, currency, transaction type or provider route. Keep the segmentation small enough that an analyst can explain it and large enough that each group has useful observations.

Start with existing fields whose meanings are stable. Do not classify one period by issuing country and another by billing country and then describe the groups as identical. Record missing or unknown values rather than quietly dropping them from the denominator.

Separate changes in composition from changes within a group. If one period contains more of a group that historically has a lower measured approval percentage, the combined rate can decline even when no group’s rate changes. This is a weighting effect, not evidence by itself of deteriorating processing.

Our [smart payment routing guide](/blog/smart-payment-routing) covers operational route selection. Use the analysis here before deciding that a routing change is the appropriate next action.

## Worked example: 87 percent becomes 75 percent

Consider a fictional merchant with two payment groups, A and B. In both periods, group A has a first-attempt approval rate of 90 percent and group B has a rate of 60 percent. The rates and counts below are invented for explanation, not industry benchmarks or customer results.

In period one, there are 900 attempts in A and 100 in B. Approved attempts are 810 and 60 respectively: 870 out of 1,000, or 87 percent overall.

In period two, there are 500 attempts in each group. Approved attempts are 450 in A and 300 in B: 750 out of 1,000, or 75 percent overall. Neither group’s approval percentage changed, but the combined percentage fell by 12 percentage points.

| Period | Group A attempts / approvals | Group B attempts / approvals | Overall approval |
| --- | --- | --- | --- |
| One | 900 / 810 | 100 / 60 | 870 / 1,000 = 87% |
| Two | 500 / 450 | 500 / 300 | 750 / 1,000 = 75% |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative approval comparison: unchanged group rates of 90 and 60 percent produce overall rates of 87 and 75 percent because the traffic mix changes" viewBox="0 0 760 250" font-family="Inter, sans-serif">
<rect width="760" height="250" rx="20" fill="#0F1729"/><text x="28" y="37" fill="#F4F7FC" font-size="21">Same group performance · different traffic weights</text><text x="28" y="89" fill="#F4F7FC" font-size="18">Period 1</text><rect x="135" y="66" width="450" height="32" fill="#6E9BFF"/><rect x="585" y="66" width="50" height="32" fill="#E6C27A"/><text x="661" y="90" fill="#F4F7FC" font-size="24">87%</text><text x="28" y="149" fill="#F4F7FC" font-size="18">Period 2</text><rect x="135" y="126" width="250" height="32" fill="#6E9BFF"/><rect x="385" y="126" width="250" height="32" fill="#E6C27A"/><text x="661" y="150" fill="#F4F7FC" font-size="24">75%</text><text x="28" y="197" fill="#6E9BFF" font-size="16">A: 90% approval in both periods</text><text x="390" y="197" fill="#E6C27A" font-size="16">B: 60% approval in both periods</text><text x="28" y="229" fill="#AEB9CC" font-size="14">Bar widths represent traffic share; percentages at right are aggregate approval rates.</text></svg>
<figcaption>The headline decline is fully explained by the illustrative mix change.</figcaption>
</figure>

To compare the second period using the first period’s weights, calculate 90 percent of 90 percent plus 10 percent of 60 percent. The result is still 87 percent. This standardised view helps isolate composition; it does not establish causation or predict what would happen if traffic were deliberately rerouted.

The next business question is why group B’s share increased. A campaign, market expansion or change in merchant portfolio might explain it. Check the real records before deciding which explanation applies. Keep the actual aggregate alongside the standardised view rather than replacing an inconvenient number.

## Make retry outcomes visible without rewarding extra attempts

If a routing change also changes retry behaviour, report how many additional attempts were submitted and how many distinct orders eventually reached the chosen outcome. A higher count of approvals can be misleading if the same order generates multiple successful operations or an unintended duplicate charge.

Use a consistent observation window. A newly created order has had less time to complete than an order from an earlier reporting period. Either wait for comparable maturity or label the current cohort as incomplete; do not compare provisional outcomes with fully observed ones as if they were equivalent.

Treat uncertain provider outcomes separately from confirmed declines. Before any retry, the operational system must follow supported status-resolution and retry rules. This measurement guide is not an instruction to resubmit ambiguous transactions.

The [developer overview](/developers) can help your team prepare questions about references, status events and provider response mapping. The analysis should be reproducible from those records rather than relying on a manually edited chart.

## Design a change you can evaluate

State one hypothesis and one primary outcome before the test. For example, a particular integration correction may reduce a specific class of failed requests within an eligible group. Define the affected population and the evidence that would support or contradict the hypothesis.

Where appropriate, compare similar groups over the same period and account for differences in market, merchant and transaction mix. A before-and-after chart alone cannot separate the effect of a configuration change from simultaneous changes in traffic.

Include guardrails for duplicate operations, latency, processing cost and later risk outcomes. The appropriate measures depend on the change and on what your providers can report. Do not remove a necessary risk control simply because a short-term approval percentage improves.

Use [merchant services reporting](/merchant-services) to connect payment observations to the relevant downstream records. Claims about revenue or settlement need those records, not only authorisation counts.

## Review the result before expanding

1. Confirm the metric definition, population and observation window are unchanged.
2. Compare the traffic mix and the rates within each meaningful group.
3. Show first attempts and later outcomes without hiding additional attempts.
4. Check data completeness, unknown statuses and duplicate operations.
5. Review operational and risk guardrails before drawing a commercial conclusion.
6. Record uncertainty and decide whether more evidence is needed.

AQ Pay provides technology and does not hold client funds by default. Approval decisions remain with the relevant payment parties, and no configuration guarantees a higher rate. For the next step, explore [AQ Pay payment orchestration](/payment-orchestration) and [book a routing and measurement discussion](/book-a-demo) with your metric definitions and an anonymised cohort breakdown.
