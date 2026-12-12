---
title: "Outlook on the web: Editor spelling and grammar checking in GCC High and DoD"
slug: "outlook-editor-proofing-and-spellcheck"
roadmapId: 495466
topic: "modern-work"
products: ["Outlook"]
summary: "Outlook on the web in GCC High and DoD checks spelling and grammar as users write email and suggests corrections. Launched October CY2025; Microsoft Learn documents no tenant switch for it, so the main task is communication."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC High","DoD"]
platforms: ["Web"]
targetDate: "October CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "high"
defaultState: "on"
action: "prepare"
licensing:
  model: "included"
  notes: "The Exchange Online service description marks Outlook on the web as available in each plan in its feature table, from Business Basic and Office 365 E1 to Exchange Online Kiosk. Microsoft publishes no licence or charge specific to Editor in Outlook on the web."
audiences: ["m365-admin","security","compliance","change-adoption"]
tags: ["outlook","microsoft-editor","connected-experiences","privacy","exchange","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 495466"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=495466"
    kind: "roadmap"
  - title: "Connected experiences in Office"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences"
    kind: "learn"
  - title: "Privacy controls available for Office products"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/products-versions-privacy-controls"
    kind: "learn"
  - title: "Use policy settings to manage privacy controls for Office for the web applications"
    url: "https://learn.microsoft.com/microsoft-365-apps/privacy/office-web-privacy-controls"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps"
    kind: "docs"
  - title: "Exchange Online service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description"
    kind: "learn"
  - title: "Exchange Online for US government environments"
    url: "https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/exchange-online-for-us-government-environments"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (New) in Government Cloud Channels"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new-gc"
    kind: "learn"
  - title: "Whether Outlook on the web checks spelling of each message when the user clicks Send (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxspellingconfiguration?view=exchange-ps"
    kind: "learn"
videos: []
related: ["connected-experiences","outlook-mailbox-policies"]
controls:
  - governs: "Whether Editor checks spelling and grammar in Outlook on the web for the tenant"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-OwaMailboxPolicy -SpellCheckerEnabled is functional only in Exchange Server 2010, so it does not serve here."
  - governs: "Whether Outlook on the web checks spelling of each message when the user clicks Send"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxSpellingConfiguration -Identity <MailboxIdParameter> -CheckBeforeSend $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxspellingconfiguration?view=exchange-ps"
    note: "Existing per-mailbox spelling checker option; its reference does not mention Editor, so test whether Editor honours it."
confidence: "medium"
created: "2026-12-12"
updated: "2026-12-12"
roadmapModified: "2026-02-19T00:15:25"
changes:
  - date: "2026-12-12"
    note: "New briefing on Editor spelling and grammar checking in Outlook on the web for GCC High and DoD."
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 36 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-12"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 36
  confirmed: 33
  unconfirmed: 1
  contradicted: 2
  attempts: 1
  hash: "e2e97d0e587629c68c28b650b067cd29"
---

## What's changing

Outlook on the web in the GCC High and DoD clouds checks spelling and grammar while a user writes an email. The roadmap item describes the checking as automatic when composing a message: mistakes are underlined in the draft, and clicking an underline shows suggested corrections.

Microsoft Learn has no admin page for Editor in Outlook on the web. What Learn does document is that Editor is one of the [connected experiences that analyse content](https://learn.microsoft.com/microsoft-365-apps/privacy/connected-experiences) (cloud services that use what users write to make suggestions), and that its basic functionality also works offline, when no content related to Editor is sent to Microsoft. The release notes for new Outlook for Windows in government clouds separately list offline browser-based spelling "when Microsoft Proofing is disabled" for GCC High.

The roadmap item is **Launched**, with a target of October CY2025, for the Web platform, in General Availability, and lists the GCC High and DoD clouds.

## Why it matters

For GCC High and DoD tenants this puts a content-analysing connected experience into the browser mail client, which most of these organisations treat differently from local spelling checks. Tenants that turned off connected experiences that analyse content for Office on Windows, Mac, iOS or Android should not assume that setting reaches Outlook on the web: Microsoft's privacy controls page lists only the optional connected experiences policy for Office apps in web browsers, and Editor is not marked as an optional connected experience.

If nobody acts, users get the suggestions, because the roadmap describes the checking as automatic. Expect questions from users who see new underlines, and from security teams asking where draft text is checked.

## Risk assessment

**Data exposure**
- Editor is listed among connected experiences that analyse content, which use what users write to make suggestions. Microsoft Learn does not describe where text from Outlook on the web drafts is processed for this feature.
- The optional connected experiences policy does not cover Editor: Editor is not one of the experiences Microsoft marks as optional on the connected experiences page.

**Security & identity**
- No new sign-in, role or permission is described for this feature in the roadmap item.

**Autonomy & actions**
- The roadmap describes corrections as suggestions revealed when the user clicks an underline; it does not describe Editor changing text on its own.

**Change & support**
- Users will see underlines on drafts and may ask how to turn them off; Microsoft Learn documents no admin switch for Editor in Outlook on the web.
- The Set-OwaMailboxPolicy -SpellCheckerEnabled parameter is functional only in Exchange Server 2010, so it does not switch this off in Exchange Online.

## Cost and licensing

Outlook on the web is part of the Exchange Online and Microsoft 365 plans: the [Exchange Online service description](https://learn.microsoft.com/office365/servicedescriptions/exchange-online-service-description/exchange-online-service-description) marks Outlook on the web as available in each plan column of its feature table (Microsoft 365 Business Basic, Business Standard, Business Premium, Office 365 E1, Microsoft 365 E3/E5 and Office 365 E3/E5, F3, Exchange Online Plan 1 and Plan 2, and Exchange Online Kiosk), subject to the page's footnotes. The [Exchange Online for US government environments](https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/office-365-us-government/exchange-online-for-us-government-environments) page lists Outlook on the web as available in GCC, GCC High and DoD.

A licence, meter or charge specific to Editor in Outlook on the web is not yet published. Indirect cost is user communication and helpdesk time.

## Scope

- **Users:** people who write email in Outlook on the web, per the roadmap's Web platform.
- **Clouds:** GCC High and DoD, as the roadmap record lists them.
- **Status:** Launched, General Availability, target October CY2025.
- **Admin roles:** none documented for this feature, because no admin setting for it is documented.
- **Out of scope:** Outlook (classic) and new Outlook for Windows, which are separate clients with their own privacy controls.

## Governance guidance

### Before rollout
- Confirm with your security team whether a content-analysing connected experience in Outlook on the web is acceptable, using Microsoft's [connected experiences](/concepts/connected-experiences/) page as the reference.
- Check whether your Cloud Policy configuration disables connected experiences that analyse content for desktop and mobile Office, and record that this does not cover Office apps in web browsers.

### At rollout
- Tell users that underlined words in Outlook on the web drafts are Editor suggestions, and that clicking one shows corrections they can accept or ignore.
- Brief the helpdesk that Microsoft Learn documents no tenant switch for Editor in Outlook on the web.

### After rollout
- Use Set-MailboxSpellingConfiguration to set CheckBeforeSend for mailboxes that must spell-check at send, after testing whether Editor honours it.
- Watch Message center and the Office for the web privacy controls page for an admin control covering Editor in Outlook on the web.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Editor checks spelling and grammar in Outlook on the web for the tenant</strong><br><small>Tenant</small><br><small class="controls__note">Set-OwaMailboxPolicy -SpellCheckerEnabled is functional only in Exchange Server 2010, so it does not serve here.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Outlook on the web checks spelling of each message when the user clicks Send</strong><br><small>User</small><br><small class="controls__note">Existing per-mailbox spelling checker option; its reference does not mention Editor, so test whether Editor honours it.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxSpellingConfiguration -Identity &lt;MailboxIdParameter&gt; -CheckBeforeSend $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxspellingconfiguration?view=exchange-ps" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant-wide switch for Editor in Outlook on the web at the time of writing (December 2026). The privacy controls for content-analysing connected experiences apply to Office on Windows, Mac, iOS and Android; for Office apps in web browsers only the *Allow the use of additional optional connected experiences in Office* policy is available, through Cloud Policy, and Editor is not an optional connected experience. The legacy Set-OwaMailboxPolicy -SpellCheckerEnabled parameter is functional only in Exchange Server 2010. Set-MailboxSpellingConfiguration changes Outlook on the web spelling checker options per mailbox; its reference does not mention Editor.

## Open questions

- Will Microsoft add an admin control, in Cloud Policy or Outlook on the web mailbox policies, to turn Editor off in Outlook on the web? Watch Message center and the Office for the web privacy controls page.
- Where is draft text from Outlook on the web processed when Editor checks it in GCC High and DoD?
- Does Editor in Outlook on the web honour the per-mailbox options set with Set-MailboxSpellingConfiguration, such as CheckBeforeSend?
- What switches off "Microsoft Proofing", which the new Outlook government release notes mention, and does it apply to Outlook on the web?

<!-- rationale
risk: Low. Editor only suggests corrections that the user chooses to apply, but Microsoft lists it as a connected experience that analyses content, and Learn documents no admin switch for it in Outlook on the web.
cost: Low. Outlook on the web comes with the Exchange Online and Microsoft 365 plans that include it; no separate Editor licence or meter is published. The cost is communication and helpdesk time.
impact: High. Every GCC High and DoD user who writes email in Outlook on the web sees underlined suggestions while composing.
-->

<!-- verifier-findings (2026-12-12, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] summary / date: The feature launched in October CY2025. | Found: Searched: supplied roadmap record status and date fields. It gives status Launched and targetDate October CY2025, but no actual launch date. | Fix: Replace 'Launched October CY2025' with 'Launched; roadmap target October CY2025'. The record establishes the status and target, not the actual launch month.
- [contradicted, blocker] front matter: licensing.notes; Cost and licensing; rationale: cost / licensing: Microsoft has not published licensing specific to Editor in Outlook on the web. | Found: Editor is included in Outlook on the web and Outlook.com when you're signed in with your Microsoft 365 account. | Fix: Replace each claim that Editor licensing is unpublished with: 'Microsoft states that Editor is included in Outlook on the web when signed in with a Microsoft 365 account.' Cite https://support.microsoft.com/office/91ecbe1b-d021-4e9e-a82e-abc4cd7163d7. Keep the separate meter or charge documentation gap distinct. | Source: https://support.microsoft.com/office/91ecbe1b-d021-4e9e-a82e-abc4cd7163d7
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].note; Risk assessment: Change & support; Governance controls / command: The Set-OwaMailboxPolicy reference says SpellCheckerEnabled functions only in Exchange Server 2010, not Exchange Online. | Found: ### -SpellCheckerEnabled This parameter is functional only in Exchange Server 2010. | Fix: Keep the reference limitation, but append: 'Microsoft's new Outlook policy-mapping page nevertheless recommends SpellCheckerEnabled for spell checker settings, conflicting with the parameter reference.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/manage/map-classic-outlook-policies-to-new-outlook. | Source: https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy?view=exchange-ps
- [supported, minor] Risk assessment: Autonomy & actions; Governance guidance: At rollout; rationale: risk / behaviour: The described corrections are suggestions that the user can choose to apply or ignore; the roadmap does not describe autonomous text changes. | Found: Choose a suggestion to incorporate it into your document. If you don't like the suggestion, choose Ignore Once. | Fix: Add https://support.microsoft.com/topic/620b24fc-9cc5-4a2f-a26b-9ff4e02cc193 to sources as 'How to spell check before sending emails in Outlook'; its Web section supports accepting or ignoring Editor suggestions. | Source: https://support.microsoft.com/topic/620b24fc-9cc5-4a2f-a26b-9ff4e02cc193
- [supported, minor] front matter: licensing.model; rationale: cost / licensing: Editor in Outlook on the web uses an included licensing model. | Found: Editor is included in Outlook on the web and Outlook.com when you're signed in with your Microsoft 365 account. | Fix: Keep licensing.model as included and add https://support.microsoft.com/office/91ecbe1b-d021-4e9e-a82e-abc4cd7163d7 to sources as 'Microsoft Editor checks grammar and more in documents, mail, and the web'. | Source: https://support.microsoft.com/office/91ecbe1b-d021-4e9e-a82e-abc4cd7163d7
- [contradicted, minor] Governance guidance: Before rollout / consistency: The checklist asks readers to check the Cloud Policy setting for content-analysing connected experiences, but the controls table has no corresponding row. | Found: Check whether your Cloud Policy configuration disables connected experiences that analyse content for desktop and mobile Office. / The controls table lists only the Editor tenant-switch gap and CheckBeforeSend. | Fix: Replace that checklist bullet with: 'Record that the content-analysis privacy policy for desktop and mobile Office is not listed as available for Office apps in web browsers.' This removes the unmatched instruction to inspect a control without adding a row.
-->
