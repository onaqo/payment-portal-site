---
{
  "slug": "white-label-merchant-portal-branding",
  "title": "White-label merchant portal branding: own the whole journey",
  "seoTitle": "White-label merchant portal branding: launch checks",
  "description": "Plan white-label merchant portal branding across domains, sender identity and support, with a practical journey test and clear ownership checks.",
  "date": "2026-12-12",
  "category": "Guides",
  "market": "Global",
  "primaryKeyword": "white-label merchant portal branding",
  "keywords": [
    "custom domain payment portal",
    "branded merchant emails",
    "payment portal sender identity",
    "white-label support ownership",
    "merchant portal launch checklist"
  ],
  "coverAlt": "Navy browser window connects a branded portal address to an envelope and support reply bubble, showing an illustrative merchant invitation journey.",
  "takeaways": [
    "Test the invitation, login, recovery and support journey as one branded experience.",
    "Separate ownership of domains, email authentication, templates and support queues.",
    "Keep contractual identity clear even when the technology is presented under your brand."
  ],
  "faq": [
    {
      "q": "What does white-label merchant portal branding include?",
      "a": "The scope can include portal appearance, domains, emails and documentation, depending on the platform and agreement. Confirm each surface and its operational owner rather than assuming a logo change covers everything."
    },
    {
      "q": "Does a branded sender name authenticate email?",
      "a": "No. A display name is different from email authentication and domain alignment. Have the responsible email administrator check the sending configuration and recipient-provider requirements."
    },
    {
      "q": "Should the portal and email use the same hostname?",
      "a": "They do not need to use the same hostname. Choose a coherent domain structure and document the purpose, configuration and owner of each address."
    },
    {
      "q": "Does white labelling change who provides acquiring?",
      "a": "No. Branding does not replace acquiring agreements, underwriting decisions or regulatory requirements. State the relevant legal and service relationships accurately."
    }
  ]
}
---

White-label merchant portal branding should cover the complete merchant journey: the invitation email, portal address, sign-in screen, account recovery and support reply. A matching logo is only one part. Merchants also need to recognise the sender, reach the expected destination and know who will help when something fails.

When procuring a [white-label payment gateway](/white-label-gateway), ask for a surface-by-surface scope and ownership agreement. AQ Pay’s service page describes branded portals, checkout, emails and documentation. Confirm the exact domains, templates, sending configuration and support responsibilities for your implementation rather than assuming every detail is automatic.

This guide focuses on brand operations and handover. It does not prescribe DNS values or promise inbox placement. Those depend on the actual platform, mail service, domain configuration and recipient systems used by your business.

## White-label merchant portal branding starts with an inventory

List every surface a merchant encounters before and after activation. Include messages triggered by an administrator as well as automated messages. An invitation may be carefully designed while a password reset or support response still uses an unfamiliar identity.

For each surface, record the visible brand, destination domain, legal identity where relevant and operational owner. Decide who supplies assets, who configures them and who signs off the result. Keep product configuration separate from responsibility for responding to merchants.

Official [payment portal branding documentation](https://resource.payrix.com/v1/docs/white-label-and-customized-branding) provides a useful example of how portal URLs, DNS setup and email assets can be separate configuration items. It illustrates questions to ask, not a statement about which settings AQ Pay exposes or how another platform must behave.

Avoid importing a vendor’s setup instructions into your environment without confirmation. The number and type of DNS records, verification steps and supported templates may differ. Obtain the implementation-specific instructions from the party responsible for your service.

## Who owns the custom domain?

Start with control of the domain account. Record who can authorise DNS changes, who handles renewals and how access is transferred when an employee or agency leaves. A launch can look successful while these operating responsibilities remain unclear.

Choose addresses that have a clear purpose. A merchant portal, API endpoint, documentation site and email sender may use different subdomains. Consistency means that the structure is understandable; it does not require every service to share one hostname.

Before switching a public address, agree the change plan, verification steps and recovery procedure with the implementation team. Test the actual destination and secure connection. Do not infer readiness from a design mock-up containing the intended address.

If you are replacing an existing portal, review the [white-label gateway migration guide](/blog/white-label-payment-gateway-migration). Old links, saved bookmarks and historical servicing can outlive the new launch. Decide what users should see when they follow an older message.

## Separate sender identity from email appearance

An email can show the correct logo and display name while its sending configuration still needs attention. Ask the mail administrator to document the visible From address, reply destination, sending service and domain authentication setup. Test actual delivered messages instead of relying only on a template preview.

Google’s [email sender guidelines](https://support.google.com/mail/answer/81126?hl=en) distinguish requirements for all senders from additional requirements for bulk senders to personal Gmail accounts. They cover authentication, including SPF, DKIM and DMARC in the relevant cases. Check the applicable rules for your sending pattern and recipient systems; a branded display name is not a substitute.

SPF identifies authorised sending infrastructure, DKIM uses a cryptographic signature, and DMARC adds domain-alignment checks and a policy framework. Have a qualified administrator verify the implementation. These mechanisms do not by themselves guarantee delivery or prove that the visible message is useful to its recipient.

Also check the reply path. If the message invites a merchant to ask for help, send a real test reply and confirm which queue receives it. A polished invitation is frustrating if the reply reaches an unmonitored mailbox.

| Surface | What to verify | Owner to agree |
| --- | --- | --- |
| Portal address | Correct destination and secure connection | Domain and platform administrators |
| Invitation email | Sender, destination link and expiry behaviour | Platform operations and email administrator |
| Recovery message | Recognisable identity and usable return journey | Identity and support teams |
| Help link | Published channel and routing | Merchant support lead |
| Support response | Brand, case context and reply path | Support operations |

## Worked example: follow one invitation end to end

Imagine a fictional payment brand called Northstar. It plans to invite a test merchant through portal.northstar.example and send the invitation from onboarding@northstar.example. These example addresses are illustrative, not production services or AQ Pay configuration instructions.

The project team sends one invitation to a controlled test mailbox. The message shows Northstar’s identity and opens the intended portal, but its reply destination points to an old agency mailbox. The portal itself passes the visual review; the complete merchant journey does not.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative Northstar journey from invitation to portal to support, with the support reply destination needing correction" viewBox="0 0 760 230" font-family="Inter, sans-serif"><rect width="760" height="230" rx="18" fill="#0F1729"/><path d="M210 111H292M468 111H550" stroke="#6E9BFF" stroke-width="3"/><g fill="#0F1729" stroke-width="2"><rect x="24" y="63" width="188" height="96" rx="14" stroke="#3DDC97"/><rect x="286" y="63" width="188" height="96" rx="14" stroke="#3DDC97"/><rect x="548" y="63" width="188" height="96" rx="14" stroke="#E6C27A"/></g><g fill="#F4F7FC" font-size="20" text-anchor="middle"><text x="118" y="105">Invitation</text><text x="380" y="105">Portal</text><text x="642" y="105">Support reply</text></g><g fill="#AEB9CC" font-size="14" text-anchor="middle"><text x="118" y="134">Identity checked</text><text x="380" y="134">Destination checked</text><text x="642" y="134">Old mailbox found</text></g><text x="25" y="204" fill="#E6C27A" font-size="15">Illustrative journey: fix the reply route, then repeat the full test.</text></svg>
<figcaption>A complete journey test can reveal ownership gaps that a logo review misses.</figcaption>
</figure>

The support lead supplies the correct queue, the configuration owner updates the reply destination and the team repeats the test. It then checks a recovery message and a support response independently, because they may use different templates or sending paths.

The acceptance record contains the tested journey, environment, observed result and responsible owner. Use test accounts and avoid putting merchant secrets or unnecessary personal information into screenshots. The goal is reproducible evidence of the experience, not a collection of attractive mock-ups.

## Keep the legal identity understandable

A branded interface should not obscure which entity contracts with the merchant or which party provides a regulated or acquiring service. Ask your legal and commercial reviewers to check the relevant terms, notices and support statements for the proposed model.

Branding does not grant a licence or change underwriting decisions. AQ Pay is a technology licensor and does not hold client funds by default. Its white-label licence does not include acquiring, settlement banking or regulatory licences.

For integration discussions, use the [developer overview](/developers) to distinguish merchant-facing documentation from the underlying implementation work. Identify who updates branded instructions when an API, authentication flow or support process changes.

## What should launch acceptance include?

1. Approve the inventory of portal, checkout, email, documentation and support surfaces.
2. Confirm domain control, renewal responsibility and access handover.
3. Verify real portal destinations and delivered email configuration with the responsible administrators.
4. Run invitation, recovery and support journeys using controlled accounts.
5. Confirm legal identity and service responsibilities with the appropriate reviewers.
6. Assign ongoing owners for template changes, domain issues and merchant complaints.

Repeat relevant checks when a sender, template, domain or support provider changes. Treat branding as a maintained service experience rather than a one-time design upload. Explore [AQ Pay’s branded gateway platform](/white-label-gateway) and [book a branding scope discussion](/book-a-demo) with your domain structure, merchant journeys and support ownership requirements.
