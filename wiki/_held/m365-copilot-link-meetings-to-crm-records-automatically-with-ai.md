---
title: "Microsoft 365 Copilot: AI links meetings to CRM records automatically"
slug: "m365-copilot-link-meetings-to-crm-records-automatically-with-ai"
roadmapId: 567004
topic: "m365-copilot"
products: ["Microsoft Copilot (Microsoft 365)"]
summary: "Microsoft plans for Copilot to connect sellers' meetings to the right CRM records automatically. Behaviour, default and licence are not yet documented; CRM and Copilot admins should review the Sales agent access settings now."
status: "in-development"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "September CY2026"
previewDate: null
risk: "medium"
cost: "low"
impact: "medium"
defaultState: "unknown"
action: "review"
licensing:
  model: "unknown"
  notes: "Not yet published for this feature. Microsoft documents Sales agent, whose meeting experience already uses CRM-linked meetings, as available as part of the Microsoft 365 Copilot licence; the roadmap item does not name Sales agent."
audiences: ["m365-admin","service-owner","security"]
tags: ["m365-copilot","sales-agent","dynamics-365","salesforce"]
sources:
  - title: "Microsoft 365 Roadmap item 567004"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=567004"
    kind: "roadmap"
  - title: "Meeting preparation card"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/meeting-prep"
    kind: "learn"
  - title: "Manage access to Sales agent and Dynamics 365 Sales plugins across Microsoft apps"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps"
    kind: "learn"
  - title: "Configure access settings for features in the Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings"
    kind: "learn"
  - title: "Administrator settings for Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/administrator-settings-sales-app"
    kind: "learn"
  - title: "Sales agent FAQ"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/sales-m365-copilot-faq"
    kind: "learn"
  - title: "Use Sales agent in Microsoft 365 Copilot"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/use-sales-chat"
    kind: "learn"
  - title: "Functional overview of Sales agent"
    url: "https://learn.microsoft.com/microsoft-sales-copilot/functional-overview"
    kind: "learn"
videos: []
related: ["m365-copilot-enable-semantic-model-in-sales-agent","dynamics-365-sales-opportunity-acceleration-chat-about-sales-opportunity-agent-insights-fr","m365-copilot-sales-development-agent-meeting-scheduling"]
controls:
  - governs: "Whether users can use Sales agent in Microsoft 365 Copilot, and which security groups"
    scope: "tenant"
    ui:
      surface: "Sales agent administrator settings (Outlook or Teams)"
      path: "Sales > Settings > Tenant > Access settings > Allow access to Sales agent > Microsoft 365 Copilot"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps"
    api: null
    note: "Global Administrator, Exchange Administrator or Power Platform Administrator. Governs Sales agent; not confirmed to govern this feature."
  - governs: "Whether post-meeting insights from recorded sales meetings are stored in Dataverse, and for whom"
    scope: "environment"
    ui:
      surface: "Sales agent administrator settings (Outlook or Teams)"
      path: "Sales > Settings > Environment > Access settings > Allow meeting insights"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings"
    api: null
    note: "On by default. Dynamics 365 System Administrator or System Customizer, or Salesforce Modify All Data or Manage Data Integrations."
  - governs: "Whether Sales agent answers with Sales data in an environment"
    scope: "environment"
    ui:
      surface: "Sales agent administrator settings (Outlook or Teams)"
      path: "Sales > Settings > Environment > Access settings > Allow access to Sales Chat"
      docs: "https://learn.microsoft.com/microsoft-sales-copilot/access-settings"
    api: null
    note: "On for all users by default. When off, Sales stays visible in Microsoft 365 Copilot and answers without Sales data."
  - governs: "Switch for automatic linking of meetings to CRM records"
    scope: "tenant"
    ui: null
    api: null
    note: "Microsoft Learn documents no setting specific to this feature at the time of writing (November 2026)."
confidence: "low"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-07-08T23:10:57"
changes:
  - date: "2026-11-30"
    note: "New briefing on the planned automatic linking of meetings to CRM records, with today's Sales agent access controls."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 56 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-11-30"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 56
  confirmed: 54
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "aeb76bec92194ed81b9a26a6aa39ab79"
---

## What's changing

Microsoft plans for Copilot to connect meetings to the correct CRM (customer relationship management) records automatically, so that deal insights are ready when a seller prepares for a customer conversation. Microsoft Learn does not describe this feature yet, so what follows about its behaviour is the roadmap's description.

The nearest documented behaviour is in Sales agent, the Copilot agent that brings Dynamics 365 Sales and Salesforce data into Outlook, Teams and Microsoft 365 Copilot. Its meeting preparation page states that a meeting "can only be linked to a CRM record from the Sales pane in Outlook", and that, once an opportunity is identified, Sales agent "uses AI-powered soft-linking to scan and match the other unsaved meetings related to this opportunity", including meetings organised by other team members. Meeting insights are linked to only one opportunity in CRM. The roadmap item does not say whether the new feature extends Sales agent or is a separate Copilot capability, or whether it writes the link back to the CRM record.

The roadmap item lists the feature as In development, targeted for September CY2026, for general availability on the web in the Worldwide (Standard Multi-Tenant) cloud. That target has passed while the status remains In development, so expect the date to move. Microsoft has not stated whether it will be on by default.

## Why it matters

An automatic match decides which deal a customer conversation belongs to. If it picks the wrong opportunity, sellers prepare with the wrong context, and insights from one customer's meetings can be shown on a record that other sellers on that opportunity also use. Sales agent's documented soft-linking already pulls in meetings organised by peer sellers, so the people who see a meeting's insights are decided by CRM record access as well as by meeting attendance.

Microsoft has not stated what happens on arrival. No source says existing behaviour changes, so this is a review item: confirm which Sales agent settings are on in your tenant and CRM environments today, because they are the controls Microsoft documents for the meeting experience this feature describes.

## Risk assessment

**Data exposure**
- Sales agent's meeting preparation already matches unsaved meetings, including other team members' meetings, to an opportunity; an automatic CRM link widens what is matched. Post-meeting insights from recorded sales meetings are stored in Dataverse by default, governed by **Allow meeting insights**. Whether this feature uses that store is not yet documented.
- For external attendees, Sales agent's meeting preparation performs a public profile lookup through Bing web search; Microsoft has not said whether this feature does.

**Security & identity**
- Sales agent shows users only the CRM environments, records, tables and fields their CRM security roles permit. Microsoft has not said which identity the automatic link uses.

**Autonomy & actions**
- The roadmap describes the link as automatic. Microsoft has not said whether a seller confirms the match or whether the CRM record is updated.

**Change & support**
- Expect support calls about meetings linked to the wrong account or opportunity. Today's documented manual route is the Sales pane in Outlook, so sellers will need to know how to correct a link.

## Cost and licensing

- **Licence:** not yet published for this feature. For Sales agent, the Sales agent FAQ states that users must have a Microsoft 365 Copilot licence and that Sales agent "is available as part of Microsoft 365 Copilot license". The use-sales-chat page adds that specific licensing requirements apply to the meeting preparation card in Microsoft 365 Copilot and points to the Microsoft Product Terms. The access settings page states that Dynamics 365 Sales Enterprise or Dynamics 365 Sales Premium can make a user eligible for Sales agent and automatic distribution.
- **Meter:** Microsoft documents no meter for this feature at the time of writing (November 2026).
- **Indirect costs:** admin time in the Sales agent settings, and Dataverse storage where meeting insights are stored.

## Scope

- **Users:** sellers preparing customer meetings in Copilot, per the roadmap description.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap item lists. **Platform:** Web.
- **CRMs:** Sales agent connects to Dynamics 365 Sales and Salesforce; which CRMs this feature supports is not yet documented.
- **Roles:** tenant-level Sales agent access settings need Global Administrator, Exchange Administrator or Power Platform Administrator. Environment-level settings need System Administrator or System Customizer in Dynamics 365, or the Modify All Data or Manage Data Integrations permission in the Salesforce user profile.
- **Status:** In development, targeted for September CY2026.

## Governance guidance

### Before rollout
- Check, as a Global, Exchange or Power Platform Administrator, whether **Microsoft 365 Copilot** is turned on under **Allow access to Sales agent**, and which security groups are allowed or restricted.
- Check, as a CRM System Administrator, whether **Allow meeting insights** stores insights for all users or only selected security groups in each CRM environment.
- Ask sales operations which CRM record types sellers link meetings to today, so wrong automatic matches can be recognised.

### At rollout
- Confirm in the Message center post for this item whether the link is on by default and whether it writes to the CRM record.
- Pilot with a security group under **Set access restrictions** > **Allow access**, clearing **Restrict auto-installed users** as the access settings page advises for allow-list pilots.

### After rollout
- Sample linked meetings with sales managers for wrong-opportunity matches in the first weeks.
- Review whether meetings marked private stay out of the linked insights, as the meeting insights setting documents for Dataverse storage.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Whether users can use Sales agent in Microsoft 365 Copilot, and which security groups</strong><br><small>Tenant</small><br><small class="controls__note">Global Administrator, Exchange Administrator or Power Platform Administrator. Governs Sales agent; not confirmed to govern this feature.</small></td><td data-label="Admin UI"><strong>Sales agent administrator settings (Outlook or Teams)</strong><br>Sales › Settings › Tenant › Access settings › Allow access to Sales agent › Microsoft 365 Copilot <a href="https://learn.microsoft.com/microsoft-sales-copilot/access-settings-apps" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether post-meeting insights from recorded sales meetings are stored in Dataverse, and for whom</strong><br><small>Environment</small><br><small class="controls__note">On by default. Dynamics 365 System Administrator or System Customizer, or Salesforce Modify All Data or Manage Data Integrations.</small></td><td data-label="Admin UI"><strong>Sales agent administrator settings (Outlook or Teams)</strong><br>Sales › Settings › Environment › Access settings › Allow meeting insights <a href="https://learn.microsoft.com/microsoft-sales-copilot/access-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Sales agent answers with Sales data in an environment</strong><br><small>Environment</small><br><small class="controls__note">On for all users by default. When off, Sales stays visible in Microsoft 365 Copilot and answers without Sales data.</small></td><td data-label="Admin UI"><strong>Sales agent administrator settings (Outlook or Teams)</strong><br>Sales › Settings › Environment › Access settings › Allow access to Sales Chat <a href="https://learn.microsoft.com/microsoft-sales-copilot/access-settings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Switch for automatic linking of meetings to CRM records</strong><br><small>Tenant</small><br><small class="controls__note">Microsoft Learn documents no setting specific to this feature at the time of writing (November 2026).</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

These rows are Sales agent controls. They govern Sales agent in Microsoft 365 Copilot and its meeting insights; Microsoft has not said that this feature is part of Sales agent, so they are today's nearest controls, not confirmed controls over automatic linking. Sales agent settings are reached inside the Sales app in Outlook or Teams, signed in with administrator credentials, and apply to the CRM environment you are signed in to (tenant settings apply to all environments). Turning off **Allow access to Sales Chat** for an environment leaves Sales visible in Microsoft 365 Copilot, answering without Sales data. The troubleshooting steps also require that agents and Sales are allowed in the Microsoft 365 admin center. Access setting changes can take up to 15 minutes to take effect.

## Open questions

- Is automatic CRM linking part of Sales agent, or a separate Microsoft 365 Copilot capability with its own switch? Watch the Message center and the Sales agent documentation.
- Does the feature write the link to the CRM record (Dynamics 365 or Salesforce), or only use it for Copilot insights?
- Is it on by default, and can sellers confirm or correct a match before it is used?
- Which licence covers it: Microsoft 365 Copilot, Dynamics 365 Sales, or both?
- When will it ship, given the September CY2026 target has passed with the item still In development?

<!-- rationale
risk: Medium. Automatic matching of meetings to CRM records can attach customer conversations to the wrong deal or surface them to colleagues; the Sales agent access settings govern the documented meeting experience, but none is documented for this feature.
cost: Low. The only known cost is admin time to check Sales agent and CRM settings; licensing for this feature is not yet published, though Sales agent is documented as part of the Microsoft 365 Copilot licence.
impact: Medium. Sellers who prepare for customer meetings in Copilot notice it; other users are not the stated audience.
-->

<!-- verifier-findings (2026-11-30, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] Cost and licensing: Indirect costs / cost: Dataverse storage of Sales agent meeting insights is an indirect cost. | Found: These tables are internal to Sales agent. The Power Platform admin center excludes them from storage usage reporting and charges, so you don't need to monitor them for storage capacity entitlements or overages. | Fix: Replace the indirect-cost bullet with '**Indirect costs:** admin time in the Sales agent settings.' Remove the claim that storing these meeting insights incurs a Dataverse storage cost. | Source: https://learn.microsoft.com/microsoft-sales-copilot/data-handling
- [unsupported, major] Risk assessment: Data exposure / behaviour: The planned automatic CRM link widens what meetings are matched relative to existing Sales agent soft-linking. | Found: Searched: '"Copilot" "Link meetings" "automatically" CRM' and 'Sales agent automatically link meetings CRM records default licensing meter identity confirmation'; read meeting-prep and use-sales-chat. Neither they nor the roadmap compare the matching scope with existing soft-linking. | Fix: Remove '; an automatic CRM link widens what is matched' and end the preceding statement with a full stop. Retain the documented existing soft-linking behaviour.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and notes; summary; Cost and licensing; rationale: cost / licensing: Feature-specific licensing is unpublished and the licensing model is unknown. | Found: Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites. | Fix: Set licensing.model to included under the standard's product-level licensing rule. Replace the first licensing note sentence with: 'Microsoft 365 Copilot is an add-on plan with specific licensing prerequisites; no licensing specific to automatic CRM linking is published.' Cite https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot. Preserve the narrower feature-specific uncertainty in the prose. | Source: https://learn.microsoft.com/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-copilot
- [supported, minor] Cost and licensing: Licence / licensing: The Sales agent FAQ states that users must have a Microsoft 365 Copilot licence to access Sales agent. | Found: You must have a Microsoft 365 Copilot license to access Sales agent. | Fix: Keep the FAQ attribution, then add: 'However, Use Sales agent in Microsoft 365 Copilot also documents Dynamics 365 Sales Enterprise or Premium access without a Microsoft 365 Copilot licence for CRM data only; Microsoft 365 Graph grounding requires the Copilot licence.' The differing guidance is at https://learn.microsoft.com/microsoft-sales-copilot/use-sales-chat, already cited. | Source: https://learn.microsoft.com/microsoft-sales-copilot/sales-m365-copilot-faq
-->
