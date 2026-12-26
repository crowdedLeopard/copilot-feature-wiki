---
title: "Outlook: option to check spelling every time before sending in new Outlook"
slug: "outlook-spell-check-before-sending-emails-in-new-outlook"
roadmapId: 571310
topic: "modern-work"
products: ["Outlook"]
summary: "New Outlook is planned to gain an option that runs a spelling check whenever a user sends an email. Users choose it; no admin switch for it is documented yet. Nothing to configure, but tell users moving from classic Outlook."
status: "in-development"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["Desktop","Web"]
targetDate: "October CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "review"
licensing:
  model: "included"
  notes: "Understand licensing in new Outlook for Windows says single-account use of the Windows app needs a plan with the desktop Microsoft 365 apps; with a qualifying account added, secondary accounts such as Business Basic or E1 can be added. Business Basic gives web and mobile Outlook. Nothing specific to this option is published."
audiences: ["m365-admin","change-adoption"]
tags: ["outlook","new-outlook","exchange","powershell","user-experience","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 571310"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=571310"
    kind: "roadmap"
  - title: "Set-MailboxSpellingConfiguration"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxspellingconfiguration"
    kind: "learn"
  - title: "Set-OwaMailboxPolicy"
    url: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-owamailboxpolicy"
    kind: "learn"
  - title: "Map classic Outlook policies to new Outlook"
    url: "https://learn.microsoft.com/outlook/troubleshoot/installation/map-classic-outlook-policies-to-new-outlook"
    kind: "learn"
  - title: "Understand licensing in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options"
    kind: "learn"
  - title: "Release notes for Outlook for Windows (new)"
    url: "https://learn.microsoft.com/officeupdates/release-notes-outlook-new"
    kind: "learn"
  - title: "Manage updates in new Outlook for Windows"
    url: "https://learn.microsoft.com/microsoft-365-apps/outlook/manage/manage-updates-new-outlook-windows"
    kind: "learn"
  - title: "View or modify policy properties in Exchange Online for Outlook on the web and the new Outlook for Windows"
    url: "https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-on-the-web/configure-outlook-web-app-mailbox-policy-properties"
    kind: "learn"
videos: []
related: ["cloud-policy","group-policy"]
controls:
  - governs: "Whether Outlook on the web checks a mailbox's spelling when the user selects Send"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-MailboxSpellingConfiguration -Identity <mailbox> -CheckBeforeSend $true"
      docs: "https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxspellingconfiguration"
    note: "Documented for Outlook on the web; default $false. Whether new Outlook's planned option uses this setting is not stated."
  - governs: "Organisation-wide or policy-wide enforcement of the spelling check before sending in new Outlook"
    scope: "tenant"
    ui: null
    api: null
    note: "Set-OwaMailboxPolicy -SpellCheckerEnabled is documented as functional only in Exchange Server 2010."
confidence: "medium"
created: "2026-12-05"
updated: "2026-12-06"
roadmapModified: "2026-09-15T23:00:36"
changes:
  - date: "2026-12-05"
    note: "New briefing: planned user option to check spelling before sending in new Outlook, with the Outlook on the web CheckBeforeSend mailbox setting as today's nearest control."
  - date: "2026-12-05"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 6 unconfirmed; taken offline until corrected"
  - date: "2026-12-06"
    note: "Corrected the licence statement to cover new Outlook's multi-account rule, replaced the unsupported Security & identity bullet, and narrowed the risk rationale to what the roadmap names."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
  - date: "2026-12-12"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 43 statements not yet confirmed"
  - date: "2026-12-18"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 41 statements not yet confirmed"
  - date: "2026-12-26"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 45 statements not yet confirmed"
version: 2
verification:
  status: "verified-with-gaps"
  date: "2026-12-26"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 45
  confirmed: 44
  unconfirmed: 1
  contradicted: 0
  attempts: 0
  hash: "e43c52d11bc55440eed231837b531c96"
---

## What's changing

Microsoft plans an option in new Outlook that checks the spelling of every email when the user sends it, so users no longer have to run a check by hand or remember to. The roadmap item describes it as something each user sets: "you can set Outlook to check spelling for you every time before sending emails". Microsoft Learn does not describe this option in new Outlook yet, so what follows about its behaviour is the roadmap's description.

Outlook on the web already has a per-mailbox setting of this kind. The Set-MailboxSpellingConfiguration reference documents a CheckBeforeSend parameter that "specifies whether Outlook on the web checks the spelling for every message when the user clicks Send", with a default of $false. Microsoft has not said whether the new Outlook option uses that same mailbox setting.

The roadmap item's status is In development, with a target of October CY2026 for Targeted Release and General Availability on the Desktop and Web platforms. That target has passed, and the new Outlook for Windows release notes, up to the 4 December 2026 entry, do not list the option. The record lists the Worldwide, GCC, GCC High and DoD clouds.

## Why it matters

This closes a gap for users moving from classic Outlook, where checking spelling before sending is an existing option with its own policy (L_Alwayscheckspellingbeforesending). Microsoft's mapping guide says that all ADMX policies and most Cloud Policy settings apply only to classic Outlook, so an organisation that enforced the classic option will not see that enforcement carry into new Outlook. Until an admin control is documented, the check in new Outlook is each user's choice.

If nobody acts, the roadmap describes no change for users who do not turn the option on. The practical work is communication: telling users where the option is once it ships, and telling helpdesk that the classic policy does not reach new Outlook.

## Risk assessment

**Data exposure**
- No change described: the roadmap item describes a check of the message being sent and names no new data source or destination.

**Security & identity**
- The roadmap describes a user setting but does not specify authentication or permission requirements.

**Autonomy & actions**
- The check runs at send time on the user's own message. The roadmap does not say whether a user can send despite flagged errors; confirm this in Targeted Release before briefing users.

**Change & support**
- Users moving from classic Outlook may expect the organisation's classic spelling policy to apply. Microsoft's mapping guide points that policy (L_Alwayscheckspellingbeforesending) to Set-OwaMailboxPolicy -SpellCheckerEnabled, but the cmdlet reference says that parameter "is functional only in Exchange Server 2010", so expect helpdesk questions until Microsoft documents a working equivalent.

## Cost and licensing

- **Licence:** Understand licensing in new Outlook for Windows says that, for single-account use with a Microsoft 365 organisational address, the Outlook for Windows desktop app (classic or new) needs a plan that includes the desktop versions of the Microsoft 365 apps. In new Outlook with multiple accounts, once an account with a qualifying desktop-app licence is added, secondary accounts licensed for products that don't include the desktop apps, such as Business Basic or E1, can be added. The same page says Business Basic provides the web and mobile versions of Outlook, and that frontline licence holders are required to use the web and mobile versions.
- **This option:** Microsoft publishes no separate licence, price or meter for checking spelling before sending at the time of writing (December 2026).
- **Indirect cost:** user communication and helpdesk time for users who relied on the classic Outlook option.

## Scope

- **Users:** anyone using new Outlook or Outlook on the web on a licence that covers that client, per the licensing page above.
- **Who configures it:** each user, as the roadmap describes it. The only documented admin-side setting is the per-mailbox CheckBeforeSend parameter for Outlook on the web (see the controls table).
- **Clouds:** the record lists Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD. The new Outlook for Windows release notes state that it "is currently not available in Azure Government"; both statements are reported here.
- **Platforms:** Desktop and Web, per the record.
- **Rollout:** the record lists Targeted Release and General Availability. Microsoft's update guidance says new features in new Outlook become available first in Targeted Release for 30 days before Standard Release.

## Governance guidance

### Before rollout
- Decide whether any mailboxes should have the Outlook on the web check preset with Set-MailboxSpellingConfiguration -CheckBeforeSend, noting that the reference describes Outlook on the web only.
- Tell helpdesk that classic Outlook's spelling-before-send policy does not carry into new Outlook and that Microsoft documents no tenant-wide equivalent yet.
- Watch Message center and the new Outlook release notes for the rollout notice, since the October CY2026 target has passed.

### At rollout
- Test the option on a Targeted Release mailbox: find where it sits in new Outlook settings and whether a user can send despite flagged errors.
- Check whether turning the option on in new Outlook changes the mailbox's CheckBeforeSend value, to learn whether the two share one setting.
- Publish short user guidance on where to turn the check on.

### After rollout
- Revisit the controls table when Microsoft documents a mailbox policy or Cloud Policy setting for this option.
- Retire classic Outlook guidance that tells users the organisation enforces the check, once they have moved to new Outlook.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether Outlook on the web checks a mailbox's spelling when the user selects Send</strong><br><small>User</small><br><small class="controls__note">Documented for Outlook on the web; default $false. Whether new Outlook's planned option uses this setting is not stated.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MailboxSpellingConfiguration -Identity &lt;mailbox&gt; -CheckBeforeSend $true</code> <a href="https://learn.microsoft.com/powershell/module/exchangepowershell/set-mailboxspellingconfiguration" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Organisation-wide or policy-wide enforcement of the spelling check before sending in new Outlook</strong><br><small>Tenant</small><br><small class="controls__note">Set-OwaMailboxPolicy -SpellCheckerEnabled is documented as functional only in Exchange Server 2010.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

The CheckBeforeSend row is a per-mailbox setting documented for Outlook on the web; whether the new Outlook option reads it is not stated, so treat it as today's nearest control rather than a control over this feature. Microsoft's guide to mapping classic Outlook policies points the classic L_Alwayscheckspellingbeforesending policy to Set-OwaMailboxPolicy -SpellCheckerEnabled, while the Set-OwaMailboxPolicy reference says that parameter is functional only in Exchange Server 2010 and governs whether the spell checker is available at all; the two pages disagree, and neither describes a way to force the check at send time in new Outlook. The Exchange cmdlet references say permissions must be assigned before running the cmdlet.

## Open questions

- Does the new Outlook option use the same mailbox setting as Set-MailboxSpellingConfiguration -CheckBeforeSend, so that admins can preset it? Watch the cmdlet reference.
- Will Microsoft add an Outlook on the web mailbox policy or Cloud Policy setting to turn the check on for everyone or lock it? Watch the policy mapping guide for new Outlook.
- When will the option reach Targeted Release, now that the October CY2026 target has passed with the item still In development? Watch Message center and the new Outlook release notes.
- How does the roadmap's GCC High and DoD listing fit the release notes statement that new Outlook for Windows is not currently available in Azure Government?
- Can a user send a message anyway when the check finds errors?

<!-- rationale
risk: Low. The roadmap describes a spelling check on the message being sent, chosen by each user; the roadmap names no new data source or destination.
cost: Low. Microsoft publishes no separate licence or meter for this option; the only cost shown is telling users and helpdesk where to find it. For single-account use, new Outlook for Windows itself needs a plan that includes the desktop apps.
impact: Low. Only users who turn the check on notice it, as an extra step when they select Send. Helpdesk may field questions from users who relied on the classic Outlook option.
-->

<!-- verifier-findings (2026-12-26, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Cost and licensing: Licence; front matter: licensing.notes; rationale: cost / licensing: Single-account use of new Outlook for Windows with a Microsoft 365 organisational address needs a plan including desktop Microsoft 365 apps. | Found: To use the Outlook for Windows desktop app (either the classic or new version) with a Microsoft 365 organizational email address, you need to purchase a plan that includes the desktop versions of the Microsoft 365 apps. | Fix: Keep the qualified body statement. In licensing.notes replace the first requirement with 'Single-account use with a Microsoft 365 organisational address needs a plan with the desktop Microsoft 365 apps'. Replace the last sentence of rationale: cost with 'For single-account use with a Microsoft 365 organisational address, new Outlook for Windows itself needs a plan that includes the desktop apps.' | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/licensing-options
- [supported, minor] Scope: Clouds; Open questions / availability: The new Outlook release notes state that Outlook for Windows (new) is currently not available in Azure Government. | Found: Outlook for Windows (new) is currently not available in Azure Government. | Fix: Retain the attributed release-notes statement and add: 'Microsoft's Control installing and using new Outlook guide also describes how to enable new Outlook for Windows Public Preview in DoD and GCC High.' Cite https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/control-install#how-to-enable-new-outlook-for-windows-public-preview-in-dod-and-gcc-high. This is client preview guidance, not confirmation of this spelling option's rollout. | Source: https://learn.microsoft.com/officeupdates/release-notes-outlook-new
- [unsupported, minor] rationale: impact / behaviour: Turning on the planned spelling check adds an extra user step when Send is selected. | Found: Searched: new Outlook spelling before sending send anyway default permissions; new Outlook check spelling before sending emails setting admin policy CheckBeforeSend. Read roadmap, spelling reference and release notes; none describes an additional user interaction for this planned option. | Fix: Replace 'Only users who turn the check on notice it, as an extra step when they select Send.' with 'The roadmap describes a spelling check that users choose to run before sending.'
-->
