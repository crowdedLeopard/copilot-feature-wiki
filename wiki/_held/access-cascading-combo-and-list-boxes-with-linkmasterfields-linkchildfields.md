---
title: "Access: cascading combo and list boxes with LinkMasterFields and LinkChildFields"
slug: "access-cascading-combo-and-list-boxes-with-linkmasterfields-linkchildfields"
roadmapId: 561328
topic: "modern-work"
products: ["Access"]
summary: "Microsoft plans to let Access combo boxes and list boxes use LinkMasterFields and LinkChildFields, so one list can filter another without VBA. It is a form design option; no admin setting is documented and no admin action is required."
status: "in-development"
releasePhase: ["General Availability","Preview"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "September CY2026"
previewDate: "July CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "unknown"
action: "review"
licensing:
  model: "included"
  notes: "Microsoft Learn lists Access among the apps in Microsoft 365 Apps, which needs an assigned licence. No licence or price specific to this property is published at the time of writing (December 2026)."
audiences: ["m365-admin","maker","change-adoption"]
tags: ["access","microsoft-365-apps","release-channels","user-experience"]
sources:
  - title: "Microsoft 365 Roadmap 561328"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561328"
    kind: "roadmap"
  - title: "SubForm.LinkMasterFields property (Access)"
    url: "https://learn.microsoft.com/office/vba/api/access.subform.linkmasterfields"
    kind: "learn"
  - title: "ComboBox object (Access)"
    url: "https://learn.microsoft.com/office/vba/api/access.combobox"
    kind: "learn"
  - title: "Release notes for Current Channel releases"
    url: "https://learn.microsoft.com/officeupdates/current-channel"
    kind: "learn"
  - title: "About Microsoft 365 Apps in the enterprise"
    url: "https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps"
    kind: "learn"
  - title: "Overview of Cloud Policy service for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365-apps/admin-center/overview-cloud-policy"
    kind: "learn"
videos: []
related: ["access-rounded-corners-on-access-form-controls","access-zooming-for-continuous-forms-and-multiple-items-forms"]
controls:
  - governs: "Administrator switch for LinkMasterFields and LinkChildFields on Access combo and list boxes"
    scope: "tenant"
    ui: null
    api: null
    note: "No admin setting is documented. The roadmap describes properties that designers set on each combo or list box."
confidence: "low"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-09-11T22:10:10"
changes:
  - date: "2026-12-06"
    note: "New briefing: planned LinkMasterFields and LinkChildFields support on Access combo and list boxes; Learn has no page on it yet."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 41 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 41
  confirmed: 38
  unconfirmed: 2
  contradicted: 1
  attempts: 1
  hash: "92d446206afb6034e96f5052052e131b"
---

## What's changing

Microsoft plans to add the LinkMasterFields and LinkChildFields properties to combo boxes and list boxes in Access forms. The roadmap item says this enables cascading dropdowns, giving the example of a Country list that filters a City list, "without writing VBA code".

Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description. At the time of writing (December 2026), the [ComboBox object reference](https://learn.microsoft.com/office/vba/api/access.combobox) lists no LinkMasterFields or LinkChildFields property, and the Current Channel release notes carry no entry for it. Today Learn documents these two properties for subforms, subreports and embedded objects, where they "specify how Microsoft Access links records in a form or report to records in a subform, subreport, or embedded object". How they will behave on a combo or list box, and whether existing controls change, is not stated.

The roadmap item has the status In development, with a preview date of July CY2026 and a target date of September CY2026. Both months have passed while the status still reads In development, so treat the timing as unconfirmed until the status changes. Its release phases are Preview and General Availability, its platform is Desktop, and its cloud is Worldwide (Standard Multi-Tenant).

## Why it matters

For most tenants this is a design convenience in a desktop app that few organisations manage centrally. It matters to teams that maintain Access databases, because the roadmap presents this property as a way to filter one list by another without code. Where designers adopt it, forms that do this today with VBA could be simplified, which is the wiki's reading of the roadmap's claim.

Microsoft has not stated what happens on arrival. No source says existing forms change, so the wiki's view is that nothing needs configuring: tell database owners the property is planned and have them test it in a copy before changing shared databases, especially databases also opened with older Access versions.

## Risk assessment

**Data exposure**
- No change is described: the roadmap item says the property filters the values one list shows according to another, and mentions no new data source or sharing.

**Security & identity**
- No change is described: the item mentions no new permissions, sign-in or identity behaviour.

**Autonomy & actions**
- No change is described: the property is set by a form designer, as the roadmap describes it, and no automated action is mentioned.

**Change & support**
- A form that uses the new property in place of VBA may behave differently when opened in an Access version without it. Microsoft has not said what older versions do with the property, so test before mixed-version users share a database.
- The roadmap lists Preview and General Availability as release phases, so users on different update channels can see the property at different times.

## Cost and licensing

Microsoft Learn's [About Microsoft 365 Apps in the enterprise](https://learn.microsoft.com/microsoft-365-apps/deploy/about-microsoft-365-apps) page lists Access among the apps in Microsoft 365 Apps and says that to use Microsoft 365 Apps, a user must have a Microsoft 365 account and an assigned licence. The roadmap item names no separate licence for this property, and no licence, price or meter specific to it is published at the time of writing (December 2026).

The indirect cost is designers' time to test the property and, where they choose, to replace existing VBA that filters lists.

## Scope

The roadmap item lists Desktop as the platform, Worldwide (Standard Multi-Tenant) as the cloud, and Preview and General Availability as release phases. It lists no US Government cloud.

The item names combo boxes and list boxes. Which Access versions, file formats and form types support the property is not stated. Microsoft 365 Apps lets administrators control how often users receive feature updates, so the update channel a device is on decides when the property can reach it once released.

## Governance guidance

### Before rollout
- Identify Access databases whose forms use VBA to filter one combo or list box by another, and tell their owners the property is planned.
- Note which of those databases are also opened with older or perpetual versions of Access, so owners know where compatibility testing matters.
- Check which update channel the devices of Access designers are on, so you know when the property can first reach them.

### At rollout
- Ask a database owner to test the property on a copy of one form before changing a shared database.
- Brief helpdesk staff that lists filtering each other through LinkMasterFields and LinkChildFields is a design change made by the database owner, not a fault.

### After rollout
- Re-read the roadmap item, the Current Channel release notes and the ComboBox reference on Learn for the property and any stated version requirements.
- Keep the original VBA version of any converted form until every user has a version of Access that supports the property.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Administrator switch for LinkMasterFields and LinkChildFields on Access combo and list boxes</strong><br><small>Tenant</small><br><small class="controls__note">No admin setting is documented. The roadmap describes properties that designers set on each combo or list box.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no administrator setting or policy for this property at the time of writing (December 2026); the roadmap describes it as a property set on each combo or list box, so the decision sits with whoever designs the form. The table records that missing switch.

The nearest existing control governs Access as a whole: the About Microsoft 365 Apps page says a deployment can be configured to exclude or remove certain Office applications, such as Access, from client computers. That removes the app, not this one property.

## Open questions

- Does a form that uses LinkMasterFields and LinkChildFields on a combo box still open, and still filter, in Access versions released before the property? Watch the ComboBox reference on Learn.
- Which Microsoft 365 Apps version and update channel first carry the property, given that the July CY2026 preview and September CY2026 target dates have passed with the item still In development? Watch the Current Channel (Preview) release notes.
- Does the property apply to both bound and unbound combo and list boxes, and to multi-select list boxes?
- Will existing forms change in any way on arrival, or only forms whose designers set the property?

<!-- rationale
risk: Low. The roadmap describes a form design property that filters one list by another; it mentions no new data access, sign-in or automated action.
cost: Low. Access comes with Microsoft 365 Apps, which needs an assigned licence; no separate licence or price for this property is published, so the known cost is testing time.
impact: Low. Access database designers and the users of the forms they change notice it; nobody else does.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, blocker] controls[0].note; summary; Risk assessment: Autonomy & actions; Governance controls; Governance guidance / role: The roadmap establishes that form designers or database owners set the new properties on each combo or list box. | Found: Searched: Access LinkMasterFields LinkChildFields combo list boxes form designer set properties. Read roadmap, ComboBox and SubForm.LinkMasterFields; only subform/object setup is documented, and the roadmap does not identify who sets the new properties. | Fix: Replace controls[0].note with 'No admin setting is documented. The roadmap plans LinkMasterFields and LinkChildFields support on combo boxes and list boxes.' In Governance controls remove 'the roadmap describes it as a property set on each combo or list box, so the decision sits with whoever designs the form'. In Autonomy & actions use 'The roadmap describes combo and list box properties and mentions no automated action.' Remove 'It is a form design option' from the summary and remove the helpdesk bullet asserting this is a design change made by the database owner, not a fault. Retain the testing advice as the wiki's advice, not a documented configuration mechanism.
- [unsupported, major] Why it matters / behaviour: Few organisations manage Access centrally. | Found: Searched: Access databases organisations centrally managed desktop application enterprise deployment. Read About Microsoft 365 Apps, which describes central deployment and configuration tools but provides no prevalence statement. | Fix: Remove 'that few organisations manage centrally' from the first sentence of Why it matters.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risk assessment: Change & support; Scope; Governance guidance: Before rollout / availability: Update channels affect when the new property can reach devices, so users on different channels may receive it at different times. | Found: Because of these criteria, some features that are in Current Channel aren't included right away in the next available feature update for Monthly Enterprise Channel. | Fix: Add https://learn.microsoft.com/microsoft-365-apps/updates/overview-update-channels to sources. Replace 'so the update channel a device is on decides when the property can reach it once released' with 'so a device's update channel affects when new features can reach it; Microsoft also documents gradual feature rollout within Current Channel.' Replace the Risk assessment channel bullet with 'Microsoft documents different feature availability across Microsoft 365 Apps update channels; the first channel and version for this property are not yet stated.' | Source: https://learn.microsoft.com/microsoft-365-apps/updates/overview-update-channels
- [contradicted, minor] Governance guidance: Before rollout; controls / consistency: The checklist asks readers to check the update-channel control, but that control has no row in the table. | Found: Check which update channel the devices of Access designers are on ... | controls: Administrator switch for LinkMasterFields and LinkChildFields on Access combo and list boxes | Fix: Remove the Before rollout bullet 'Check which update channel the devices of Access designers are on, so you know when the property can first reach them.' It names a control absent from the table; do not add an unverified control row.
-->
