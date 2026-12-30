---
title: "OneDrive for iPhone and iPad: annotate PDFs with Apple Pencil"
slug: "onedrive-annotate-with-apple-pencil-experience-on-onedrive-for-ios"
roadmapId: 481517
topic: "modern-work"
products: ["OneDrive"]
summary: "Microsoft plans an Apple Pencil annotation experience, with pressure-matched strokes, in the OneDrive apps for iOS and iPadOS. No admin switch is documented; tell iPad users and the helpdesk when it appears."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)","GCC","GCC High","DoD"]
platforms: ["iOS"]
targetDate: "July CY2025"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "prepare"
licensing:
  model: "included"
  notes: "Microsoft's OneDrive PDF features page lists annotation and markup tools as available free of cost for OneDrive for work/school. Nothing specific to the Apple Pencil experience is published."
audiences: ["m365-admin","change-adoption","end-user"]
tags: ["onedrive","pdf-viewer","ios","mobile","intune-app-protection","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 481517"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=481517"
    kind: "roadmap"
  - title: "Features available for PDFs in OneDrive in Web and mobiles/iPads"
    url: "https://learn.microsoft.com/sharepoint/onedrive-pdf-features"
    kind: "learn"
  - title: "How to create and assign app protection policies"
    url: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    kind: "learn"
  - title: "targetApps action"
    url: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    kind: "docs"
videos: []
related: ["onedrive-pdf-annotation-for-sensitivity-label-protected-pdfs-in-the-onedrive-apps-ios-and","onedrive-presentation-mode-for-pdfs-in-the-ios-app-on-ipad","onedrive-pdf-annotation-for-sensitivity-label-protected-pdfs-in-onedrive-sharepoint-web-vi"]
controls:
  - governs: "Tenant or user switch for Apple Pencil annotation in OneDrive for iOS"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft documents only user steps for annotation in the OneDrive mobile app."
  - governs: "Which apps an Intune app protection policy protects on iOS, including OneDrive"
    scope: "app"
    ui:
      surface: "Microsoft Intune admin center"
      path: "Apps > Protection > Create policy > iOS/iPadOS > Basics > Apps > Target policy to"
      docs: "https://learn.microsoft.com/intune/app-management/protection/create-policy"
    api:
      kind: "graph"
      call: "POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps"
      docs: "https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0"
    note: "Existing control over the OneDrive app as a whole, not an annotation switch. The request body sets apps. The Graph API for Intune requires an active Intune licence."
confidence: "medium"
created: "2026-12-10"
updated: "2026-12-10"
roadmapModified: "2025-02-27T20:15:46"
changes:
  - date: "2026-12-10"
    note: "New briefing: Apple Pencil annotation in the OneDrive apps for iOS and iPadOS, with its target date passed and no admin switch documented."
  - date: "2026-12-10"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 38 statements not yet confirmed"
  - date: "2026-12-22"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 1 of 39 statements not yet confirmed"
  - date: "2026-12-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 2 of 39 statements not yet confirmed"
version: 1
verification:
  status: "verified-with-gaps"
  date: "2026-12-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 39
  confirmed: 37
  unconfirmed: 2
  contradicted: 0
  attempts: 0
  hash: "90c373b72d35efac0da83212d995f337"
---

## What's changing

Microsoft plans a reworked annotation experience for Apple Pencil in the OneDrive apps for iOS and iPadOS. The roadmap item describes several types of annotation tools and "expressive strokes" that match the pressure of the pen.

Microsoft Learn does not describe the Apple Pencil experience yet, so what is said here about its behaviour comes from the roadmap description. The [OneDrive PDF features page](https://learn.microsoft.com/sharepoint/onedrive-pdf-features) documents the annotation tools that the OneDrive mobile app already has for PDFs: digital ink, highlighting, shapes and sticky notes, with a colour picker and ink thickness and transparency settings. Users save their annotations back to OneDrive. Microsoft has not stated whether the Apple Pencil experience is switched on for users when it arrives.

The roadmap item is **In development** for General Availability, with a target of **July CY2025**. That target has passed and the status has not moved, so treat the timing as unknown. The record lists Worldwide, GCC, GCC High and DoD, on iOS.

## Why it matters

This is a user-facing change to an editing tool, not a change to data access. Its main effect on a tenant is support load: iPad users who mark up PDFs, such as field staff, teachers or reviewers, will see new tools and pressure-sensitive strokes, and the helpdesk will get questions about them.

Microsoft has not stated what happens on arrival. No source says that existing behaviour changes beyond the annotation tools, and Microsoft Learn documents no admin setting for the feature at the time of writing (see Governance controls). So the only preparation is to tell the people who annotate PDFs on iPad and to check that your existing app protection policy covers OneDrive.

## Risk assessment

**Data exposure**
- Annotations in the OneDrive app are saved back to the PDF in OneDrive. Plan on the basis that anyone who can open the file sees saved ink, so hand-written comments on a shared PDF are as visible as typed ones.

**Security & identity**
- No change: the roadmap describes drawing tools and does not mention sign-in, permissions or new connections.

**Autonomy & actions**
- No change: annotations are made and saved by the user.

**Change & support**
- New tools and pressure-sensitive strokes will produce how-to questions from iPad users. The roadmap target date has passed while the item is still In development, so the arrival date is unknown. Watch for an app update rather than a fixed date.
- On devices with an Intune app protection policy for OneDrive, the policy's data protection settings still apply to the OneDrive app. Microsoft has not published anything about how they interact with the new tools.

## Cost and licensing

Microsoft's [OneDrive PDF features page](https://learn.microsoft.com/sharepoint/onedrive-pdf-features) lists **Annotation and markup tools** among the PDF features available free of cost, for OneDrive for home and for OneDrive for work/school. The Apple Pencil experience is a new way of using those tools, so it falls under that entry. The page publishes no licence, price or meter specific to Apple Pencil annotation, and the roadmap item names none.

Indirect costs are helpdesk time and user communication. If you script app protection through Microsoft Graph, the Graph API for Intune requires an active Intune licence for the tenant.

## Scope

- **Users:** people who use the OneDrive app on iPhone or iPad to annotate PDFs. The roadmap names Apple Pencil, so iPad users with a pencil are the main audience.
- **Platforms:** iOS (the roadmap description says the iOS and iPadOS apps).
- **Clouds:** Worldwide (Standard Multi-Tenant), GCC, GCC High and DoD, per the roadmap record.
- **Rollout:** In development, General Availability, targeted for July CY2025 (passed). Microsoft has not published rollout mechanics.

## Governance guidance

### Before rollout
- Identify the groups who annotate PDFs on iPad, such as inspection, education or review teams, so communication reaches them.
- Check that your iOS/iPadOS app protection policy targets OneDrive (Microsoft Intune admin center > Apps > Protection) if you manage the app on personal devices.
- Brief the helpdesk that OneDrive's PDF annotation tools on iPhone and iPad are changing, with a link to Microsoft's PDF features page.

### At rollout
- Test annotating and saving a PDF with an Apple Pencil on a managed iPad once the OneDrive app update arrives, including a PDF in a shared folder.
- Tell the identified groups that saved annotations are part of the PDF and visible to anyone the file is shared with.

### After rollout
- Watch helpdesk tickets about OneDrive PDF annotation on iPad for the first weeks after the update.
- Check the OneDrive PDF features page for an updated description of the Apple Pencil tools.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant or user switch for Apple Pencil annotation in OneDrive for iOS</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft documents only user steps for annotation in the OneDrive mobile app.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which apps an Intune app protection policy protects on iOS, including OneDrive</strong><br><small>App</small><br><small class="controls__note">Existing control over the OneDrive app as a whole, not an annotation switch. The request body sets apps. The Graph API for Intune requires an active Intune licence.</small></td><td data-label="Admin UI"><strong>Microsoft Intune admin center</strong><br>Apps › Protection › Create policy › iOS/iPadOS › Basics › Apps › Target policy to <a href="https://learn.microsoft.com/intune/app-management/protection/create-policy" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>Microsoft Graph</strong><br><code>POST /v1.0/deviceAppManagement/managedAppPolicies/{managedAppPolicyId}/targetApps</code> <a href="https://learn.microsoft.com/graph/api/intune-mam-managedapppolicy-targetapps?view=graph-rest-1.0" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or user setting that turns OneDrive PDF annotation, or the Apple Pencil experience, on or off at the time of writing (December 2026). The app protection row is an existing control over the OneDrive app as a whole, not a switch for annotation. Creating or changing app protection policies is done in the Microsoft Intune admin center; calling the Graph targetApps action needs the DeviceManagementApps.ReadWrite.All permission, and the Graph API for Intune requires an active Intune licence for the tenant.

## Open questions

- Will the Apple Pencil experience reach users automatically with an app update, or does each user turn it on? Watch Message center and the roadmap item.
- When will it ship, given that the July CY2025 target has passed and the item is still In development? Watch the roadmap item.
- Are pressure-sensitive strokes saved into the PDF in a form other PDF readers display, or only in OneDrive? Watch the OneDrive PDF features page.
- Will Microsoft add an admin setting for PDF annotation in the OneDrive mobile apps? Watch the OneDrive PDF features page and the Set-SPOTenant reference.

<!-- rationale
risk: Low. It changes how users draw on PDFs they can already annotate in the OneDrive app; the roadmap describes no new data access, sharing or automation.
cost: Low. Microsoft lists OneDrive's PDF annotation and markup tools as free for OneDrive for work/school; the only cost shown is helpdesk and communication time. Nothing specific to Apple Pencil is published.
impact: Low. Only people who annotate PDFs in the OneDrive app on iPhone or iPad, mostly Apple Pencil owners, will notice.
-->

<!-- verifier-findings (2026-12-30, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Why it matters; Risk assessment: Security & identity; rationale: risk / behaviour: The new Apple Pencil experience does not change data access. | Found: Searched: OneDrive iOS PDF saved annotations shared visible permissions data access Apple Pencil. Read the roadmap record and learn.microsoft.com/sharepoint/onedrive-pdf-features; neither states that the new experience leaves data access unchanged. | Fix: Replace 'This is a user-facing change to an editing tool, not a change to data access.' with 'The roadmap describes a user-facing change to annotation tools and does not mention changes to data access.' In Security & identity, remove 'No change:' and retain the statement about what the roadmap mentions.
- [unsupported, major] Risk assessment: Data exposure; Governance guidance: At rollout / behaviour: Saved annotations are visible to anyone the PDF is shared with. | Found: Searched: "OneDrive" "PDF" "annotations" "shared"; OneDrive iOS PDF saved annotations shared visible permissions data access Apple Pencil. Read OneDrive PDF features: it documents saving and collaboration, not universal recipient display of the new strokes. | Fix: Replace 'Tell the identified groups that saved annotations are part of the PDF and visible to anyone the file is shared with.' with 'Tell the identified groups that annotations are saved back to OneDrive, and test how saved Apple Pencil strokes display for people the PDF is shared with.' Keep the data-exposure paragraph as a conservative planning assumption, not a guarantee of display.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; controls[1].note; Governance controls / applicability: An Intune app protection policy targeting OneDrive applies its data protection settings to the app. | Found: These policy settings are enforced only when using apps in the work context. When end users use the app to do a personal task, they aren't affected by these policies. | Fix: Replace 'On devices with an Intune app protection policy for OneDrive, the policy's data protection settings still apply to the OneDrive app.' with 'On devices with an Intune app protection policy for OneDrive, the policy's data protection settings apply when the app is used in the work context; personal tasks are not affected.' | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
- [supported, minor] Governance guidance: Before rollout / admin-path: Apps > Protection in the Intune admin center is the starting page for checking whether an existing policy targets OneDrive. | Found: In the Protection pane, select the policy you want to change. ... select Properties. ... Next to the section titled Apps, select Edit. ... Use the Apps page to choose which apps to target with this policy. | Fix: Complete the checklist path as 'Microsoft Intune admin center > Apps > Protection > policy > Properties > Apps > Edit > Target policy to'. | Source: https://learn.microsoft.com/intune/app-management/protection/create-policy
-->
