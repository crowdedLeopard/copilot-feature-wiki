---
title: "Microsoft Clipchamp: preset in and out animations for text in the video editor"
slug: "microsoft-clipchamp-new-text-and-shape-animations-in-the-video-editor"
roadmapId: 564968
topic: "modern-work"
products: ["Microsoft Clipchamp"]
summary: "Clipchamp's video editor gains preset in and out animations for text layers, with duration, direction and preview. Users choose whether to use them; no admin action is needed."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "July CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "The Clipchamp service description says Clipchamp Standard is included with Microsoft 365 E3, E5, Business Premium, Business Standard and the matching Office 365 plans, with a premium add-on available. Whether text animations sit in Standard or Premium is not yet published."
audiences: ["end-user","change-adoption","m365-admin"]
tags: ["clipchamp","user-experience","licensing"]
sources:
  - title: "Microsoft Clipchamp service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description"
    kind: "learn"
  - title: "Microsoft Clipchamp"
    url: "https://learn.microsoft.com/clipchamp/"
    kind: "learn"
  - title: "Product names and service plan identifiers for licensing"
    url: "https://learn.microsoft.com/entra/identity/users/licensing-service-plan-reference"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 564968"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=564968"
    kind: "roadmap"
  - title: "Whether a user can use Clipchamp at all (the Microsoft Clipchamp service plan in their licence) (Microsoft 365 admin center)"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    kind: "learn"
  - title: "Whether a user can use Clipchamp at all (the Microsoft Clipchamp service plan in their licence) (PowerShell)"
    url: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    kind: "learn"
videos: []
related: ["m365-copilot-ai-generated-video-drafts-include-text-animations-and-new-layout-options","licensing"]
controls:
  - governs: "Whether a user can use Clipchamp at all (the Microsoft Clipchamp service plan in their licence)"
    scope: "user"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Billing > Licenses > user or group > apps and services"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users"
    api:
      kind: "powershell"
      call: "Set-MgUserLicense -UserId \"<UPN>\" -AddLicenses $addLicenses -RemoveLicenses @()"
      docs: "https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell"
    note: "Turns off Clipchamp as a whole, not text animations alone. DisabledPlans inside -AddLicenses lists the service plans to turn off. Needs at least License or User Administrator."
  - governs: "Separate switch for text animations in the Clipchamp editor"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026)."
confidence: "low"
created: "2026-12-08"
updated: "2026-12-08"
roadmapModified: "2026-09-04T22:03:41"
changes:
  - date: "2026-12-08"
    note: "New briefing: preset text animations in the Clipchamp editor, launched with a July CY2026 target; no admin setting specific to the feature is documented."
  - date: "2026-12-08"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 32 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-08"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 32
  confirmed: 31
  unconfirmed: 1
  contradicted: 0
  attempts: 1
  hash: "b4095d4da1a188ea721bfff521c96fb1"
---

## What's changing

Microsoft Clipchamp's video editor adds simple animations for text layers. According to the roadmap item, users can apply preset in and out animations, set how long each animation lasts, choose its direction, and preview the animated text in the editor before exporting the video.

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. The roadmap presents the animations as options a user applies to a text layer; it does not say that existing projects or text change.

The roadmap item is marked **Launched**, General Availability, with a target of July CY2026, for the Worldwide (Standard Multi-Tenant) cloud. The record lists **Web** as the platform, while its description says the capability will be available in both the web and native desktop versions of Clipchamp. The item's title mentions text **and shape** animations, but the description covers text layers only.

## Why it matters

For most tenants this is a change in what video creators can do, not in what the service touches. The animations live inside Clipchamp projects, and the Clipchamp service description says those projects are stored on OneDrive or SharePoint, so they sit in the same locations as the rest of a user's video work.

If nobody acts, users who already have Clipchamp will find the animation options in the editor and can use them or ignore them. The only decision worth taking is whether training material or video style guides for corporate content should mention them.

## Risk assessment

**Data exposure**
- No change: the roadmap describes visual options for text a user has already typed into a project; nothing in it reads or shares new data.

**Security & identity**
- No change: the roadmap description mentions no new sign-in, connection or permission.

**Autonomy & actions**
- No change: the roadmap describes users choosing and applying preset animations to their own text layers.

**Change & support**
- Users may ask why the option they see in one Clipchamp version is missing in another, because the record lists Web while the description promises the desktop app too.
- If text animations turn out to be a Premium feature, users on Clipchamp Standard may see options they cannot use; Microsoft has not published which plan includes them.

## Cost and licensing

**Licence.** The [Microsoft Clipchamp service description](https://learn.microsoft.com/office365/servicedescriptions/windows-365-service-description/microsoft-clipchamp-service-description) states that Clipchamp Standard is included for users with Microsoft 365 E3, Microsoft 365 E5, Microsoft 365 Business Premium, Microsoft 365 Business Standard, Office 365 E3, Office 365 E5, Office 365 Business Premium and Office 365 Business Standard, and that a premium add-on is available for these users. Its feature table lists "Text: Basic" for both Standard and Premium and does not list text animations, so which plan includes them is not yet published.

**Meter.** The roadmap item and the service description describe no meter for this feature.

**Indirect costs.** Updating video guidance or training for content creators, if the organisation has a house style for video.

## Scope

- **Users:** people who can use the Clipchamp video editor; the service description lists the Microsoft 365 and Office 365 plans that include Clipchamp Standard.
- **Cloud:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** the record lists Web; its description says web and native desktop versions of Clipchamp. The service description says Clipchamp is accessible from the Microsoft Edge and Google Chrome browsers.
- **Status:** Launched, General Availability, target July CY2026.
- **Configuration:** Microsoft Learn documents no admin setting specific to text animations at the time of writing (December 2026); access to Clipchamp itself follows the user's licence and its Microsoft Clipchamp service plan.

## Governance guidance

### Before rollout
- Check which users have the Microsoft Clipchamp service plan turned on in their licence (Microsoft 365 admin center > Billing > Licenses), since that decides who sees the editor at all.
- Decide whether corporate video guidance should cover animated titles, such as preferred durations or a ban on distracting effects for accessibility.

### At rollout
- Tell video creators that preset in and out animations are available for text layers and can be previewed before export.
- Note in support guidance that availability may differ between Clipchamp on the web and the desktop app.

### After rollout
- Watch the Clipchamp service description for whether text animations are listed under Standard or Premium.
- Recheck the roadmap item for a separate entry covering shape animations.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether a user can use Clipchamp at all (the Microsoft Clipchamp service plan in their licence)</strong><br><small>User</small><br><small class="controls__note">Turns off Clipchamp as a whole, not text animations alone. DisabledPlans inside -AddLicenses lists the service plans to turn off. Needs at least License or User Administrator.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Billing › Licenses › user or group › apps and services <a href="https://learn.microsoft.com/microsoft-365/admin/manage/assign-licenses-to-users" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-MgUserLicense -UserId &quot;&lt;UPN&gt;&quot; -AddLicenses $addLicenses -RemoveLicenses @()</code> <a href="https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Separate switch for text animations in the Clipchamp editor</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no admin setting for this feature at the time of writing (December 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no setting that turns text animations on or off separately at the time of writing (December 2026). The only lever is access to Clipchamp as a whole, through the Microsoft Clipchamp service plan in each user's licence. Changing apps and services in the admin centre needs at least the License Administrator or User Administrator role. With PowerShell, the DisabledPlans value passed in -AddLicenses overwrites the user's existing disabled plans, so merge the current state first, as the reference page shows.

## Open questions

- Does this release include shape animations, as the roadmap title says, or only text layers, as its description says? Watch the roadmap item.
- Are text animations part of Clipchamp Standard, or only Premium? Watch the Clipchamp service description's feature table.
- Has the native desktop app received the animations at the same time as the web version, given that the record lists only Web?

<!-- rationale
risk: Low. The roadmap describes visual animation options for text that users add to their own projects; nothing in it reads, moves or shares data in a new way.
cost: Low. Clipchamp Standard is included in Microsoft 365 and Office 365 E3, E5, Business Standard and Business Premium; Microsoft has not published which plan the animations need, so the known cost is user communication.
impact: Low. Only Clipchamp users who add text to a video and choose to animate it will notice; administrators see no change.
-->

<!-- verifier-findings (2026-12-08, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] Governance controls: closing paragraph, 'The only lever is access to Clipchamp as a whole' / applicability: The only administrative lever is access to Clipchamp as a whole through the Microsoft Clipchamp service plan. | Found: Searched: 'Clipchamp manage access organization service plan only disable access'; read Clipchamp overview, licensing service-plan reference and Disable access to Microsoft 365 services with PowerShell. None states licence removal is the only access-control mechanism. | Fix: Replace the sentence with: 'One documented way to control service access is through the Microsoft Clipchamp service plan in each user's licence.' Keep the separate, search-supported statement that no text-animation-specific switch is documented. The service-plan reference and https://learn.microsoft.com/microsoft-365/enterprise/disable-access-to-services-with-microsoft-365-powershell support this narrower wording, not the assertion that this is the only possible lever.
-->
