---
title: "Microsoft Teams: branded meeting reactions in Teams Premium meeting themes"
slug: "microsoft-teams-branded-meeting-reactions"
roadmapId: 541830
topic: "modern-work"
products: ["Microsoft Teams"]
summary: "Admins can replace the five default meeting reactions with their own images inside a Teams Premium meeting theme. Nothing changes until an admin uploads reactions; organisers then need Teams Premium and a customization policy."
status: "launched"
releasePhase: ["General Availability","Targeted Release"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Desktop"]
targetDate: "May CY2026"
previewDate: null
risk: "low"
cost: "medium"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "add-on"
  notes: "Branded meeting reactions are part of meeting themes, which Microsoft lists as a Teams Premium feature. Teams Premium is an add-on licence; users need both a Teams licence and a Teams Premium licence."
audiences: ["m365-admin","service-owner","change-adoption"]
tags: ["teams","teams-premium","meeting-themes","emoji","meeting-policy","guest-access"]
sources:
  - title: "Microsoft 365 Roadmap 541830"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=541830"
    kind: "roadmap"
  - title: "Create and manage meeting themes for Teams meetings"
    url: "https://learn.microsoft.com/microsoftteams/meeting-themes"
    kind: "learn"
  - title: "Microsoft Teams Premium - Overview for admins"
    url: "https://learn.microsoft.com/microsoftteams/enhanced-teams-experience"
    kind: "learn"
  - title: "Manage reactions in Teams meetings and events"
    url: "https://learn.microsoft.com/microsoftteams/manage-reactions-meetings"
    kind: "learn"
  - title: "Assign policies to users and groups"
    url: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    kind: "learn"
  - title: "Release notes for Microsoft Teams admin features"
    url: "https://learn.microsoft.com/officeupdates/teams-admin"
    kind: "learn"
  - title: "Which groups of organisers get a customization policy and its branded reactions (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsmeetingbrandingpolicy"
    kind: "learn"
  - title: "Whether organisers can disable branded reactions for a meeting in Meeting options (PowerShell)"
    url: "https://learn.microsoft.com/powershell/module/teams/set-csteamsmeetingbrandingpolicy"
    kind: "learn"
videos: []
related: ["teams-premium","meeting-policy","microsoft-teams-share-reactions-at-events-with-up-to-100-000-attendees","microsoft-teams-recently-used-emojis-sync-across-devices"]
controls:
  - governs: "Which images replace each default meeting reaction in a theme"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Customization policies > policy > Customize meeting visuals > Edit meeting themes > Custom reactions > Upload"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-themes"
    api: null
    note: "Upload a static PNG and an animated PNG sprite per reaction; Revert returns a reaction to the default. The theme applies once its Currently active toggle is On."
  - governs: "Which groups of organisers get a customization policy and its branded reactions"
    scope: "group"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Customization policies > Group policy assignment > Add group"
      docs: "https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups"
    api:
      kind: "powershell"
      call: "Grant-CsTeamsMeetingBrandingPolicy -Group <group> -PolicyName <policy name> -Rank <rank>"
      docs: "https://learn.microsoft.com/powershell/module/teams/grant-csteamsmeetingbrandingpolicy"
    note: "Assign to users or groups with a Teams Premium licence. Teams Premium licensed users get the global default policy unless a custom policy applies."
  - governs: "Whether organisers can disable branded reactions for a meeting in Meeting options"
    scope: "user"
    ui: null
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingBrandingPolicy -Identity <policy name> -EnableMeetingOptionsBrandedReactionsOverride $true"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsmeetingbrandingpolicy"
    note: "The default policy value is $false, which prevents organisers from disabling branded reactions through Meeting options."
  - governs: "Whether organisers can turn off the meeting theme for a meeting"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Customization policies > policy > Allow organizer to control meeting theme"
      docs: "https://learn.microsoft.com/microsoftteams/meeting-themes"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingBrandingPolicy -Identity <policy name> -EnableMeetingOptionsThemeOverride $true"
      docs: "https://learn.microsoft.com/powershell/module/teams/set-csteamsmeetingbrandingpolicy"
    note: "When organisers turn the theme off, the meeting reverts to the default Teams theme. Whether this also removes branded reactions is not stated."
  - governs: "Whether meeting reactions are on by default in organisers' Meeting options"
    scope: "user"
    ui:
      surface: "Teams admin center"
      path: "Meetings > Meeting policies > policy > Meeting engagement > Reactions"
      docs: "https://learn.microsoft.com/microsoftteams/manage-reactions-meetings"
    api:
      kind: "powershell"
      call: "Set-CsTeamsMeetingPolicy -Identity <policy name> -AllowMeetingReactions Disabled"
      docs: "https://learn.microsoft.com/microsoftteams/manage-reactions-meetings"
    note: "Sets the default only; organisers can change it for each meeting and event. Applies to reactions generally, not only branded ones."
confidence: "high"
created: "2026-12-06"
updated: "2026-12-06"
roadmapModified: "2026-07-21T22:37:32"
changes:
  - date: "2026-12-06"
    note: "First briefing: branded meeting reactions in Teams Premium meeting themes, with the customization policy controls and the PowerShell-only branded-reactions override."
  - date: "2026-12-06"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 52 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-06"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 52
  confirmed: 50
  unconfirmed: 1
  contradicted: 1
  attempts: 1
  hash: "7ee952a5f89cca6f899b49e01f1c6367"
---

## What's changing

Admins can now replace the default Teams meeting reactions (Like, Heart, Applause, Laugh, Surprised) with their own images, as part of a meeting theme. Microsoft's meeting themes page describes branded reactions as one element of a theme, next to the logo, custom image and brand colour, and says the images an admin uploads replace the images in the default reactions.

Each customised reaction needs two files: a static PNG (100 x 100 pixels, transparent background) and a matching PNG sprite for the animated reaction (one column 100 pixels wide by 5,100 pixels high, 51 frames at 24 frames per second). Admins upload them in the Teams admin center inside a customization policy's theme; Microsoft states that images must be uploaded there, and `Set-CsTeamsMeetingBrandingPolicy` cannot upload them. A **Revert** option returns a single reaction to the default. Branded reactions do not yet support the skin tone preferences users set.

Only organisers with a Teams Premium licence can create meetings and events that include meeting themes, but everyone who joins sees them: unlicensed users in the organisation, guests, external users and anonymous users.

The roadmap item is **Launched**, with a target of May CY2026, for Desktop in the Worldwide cloud, under General Availability and Targeted Release. Microsoft's Teams admin release notes list branded meeting reactions under May 20, 2026.

## Why it matters

This is a brand and communications decision more than a security one. Nothing changes on arrival: reactions stay at the Teams defaults until an admin uploads images to a theme in a customization policy and the theme is active. Once that is done, the images appear in meetings run by organisers under that policy, in front of customers, partners and anonymous attendees, so the images need the same sign-off as anything else published externally.

Two details matter for support. Microsoft does not validate ownership of logos or images in meeting themes, so users meeting other organisations should not treat a branded lobby or reaction as proof of who they are meeting. And with the policy default, organisers are prevented from disabling branded reactions for an individual meeting through Meeting options; allowing it is a per-policy PowerShell parameter, with no Teams admin center setting documented at the time of writing (December 2026).

## Risk assessment

**Data exposure**
- Uploaded images and their image URL are visible to all participants, including external users, guests, unverified users and anyone with the join link. Do not upload anything that is not meant to be public. To stop the images showing, Microsoft's page says to delete them from the theme (Meeting customization policy > theme > Delete theme).

**Security & identity**
- Microsoft doesn't validate ownership of brand logos or images in meeting themes. Another organisation could show reactions that look like yours, so tell users that branding is not a sign of identity.

**Autonomy & actions**
- No change: the feature only swaps reaction images. It does not read or act on meeting content.

**Change & support**
- Familiar reaction icons change for participants in themed meetings. Microsoft asks that each image match its reaction name, for example no unrelated image in place of Laugh, so that the meaning stays clear.
- Branded reactions ignore users' skin tone preferences for now, which may prompt questions from users who set one.
- The **Allow organizer to control meeting theme** toggle and the separate branded-reactions override (`-EnableMeetingOptionsBrandedReactionsOverride`, default `$false`) decide what organisers can turn off; expect requests to switch reactions off for sensitive meetings.

## Cost and licensing

**Licence.** Meeting themes, which include branded meeting reactions, are listed as a Teams Premium feature on Microsoft's [Teams Premium overview for admins](https://learn.microsoft.com/microsoftteams/enhanced-teams-experience). Teams Premium is an add-on licence, and users need both a Teams licence and a Teams Premium licence. The [meeting themes page](https://learn.microsoft.com/microsoftteams/meeting-themes) says only organisers with a Teams Premium licence can create meetings and events that include meeting themes. Attendees need no Premium licence to see them. See [/concepts/teams-premium/](/concepts/teams-premium/).

**Meter.** Microsoft documents no meter for this feature at the time of writing (December 2026); the Teams Premium overview lists meeting themes under the add-on licence.

**Indirect costs.** Design time to produce the static and animated image for each of the five reactions to Microsoft's specification, brand and legal sign-off, and admin time to keep customization policies assigned to the right organisers.

## Scope

- **Who can use it:** organisers with a Teams Premium licence who are covered by a customization policy that holds an active theme with branded reactions. All Teams Premium licensed users get the global default customization policy, and custom policies override it.
- **Who sees it:** anyone who joins those meetings and events, including guests, external users and anonymous users.
- **Who configures it:** an admin with access to the Teams admin center. Images can be uploaded only there; PowerShell manages and assigns the policies.
- **Limits:** up to five themes per customization policy.
- **Clouds:** Worldwide (Standard Multi-Tenant), as the roadmap record lists it.
- **Platforms:** the roadmap record lists Desktop. The meeting themes page notes that images aren't visible on mobile clients.
- **Rollout:** General Availability and Targeted Release; status Launched, target May CY2026.

## Governance guidance

### Before rollout
- Decide with brand and communications teams whether to brand reactions at all, and get sign-off on images that will be visible to guests and anonymous attendees.
- Check which organisers hold Teams Premium, since only they can run themed meetings.
- Decide per customization policy whether organisers may turn branded reactions off for a meeting, and set `-EnableMeetingOptionsBrandedReactionsOverride` accordingly.

### At rollout
- Upload the static and animated image for each reaction under **Custom reactions** in the theme, and use **Preview** > **Custom reactions** to check them before switching the theme's **Currently active** toggle to **On**.
- Assign each customization policy to the Teams Premium groups whose meetings should carry that brand, using **Group policy assignment** or `Grant-CsTeamsMeetingBrandingPolicy`.
- Tell users that branded lobbies and reactions are not proof of an organisation's identity.

### After rollout
- Revert or delete reaction images when a campaign or event theme ends, since participants keep seeing them while the theme is active.
- Review the meeting policy **Reactions** setting where some groups should have reactions off by default.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which images replace each default meeting reaction in a theme</strong><br><small>User</small><br><small class="controls__note">Upload a static PNG and an animated PNG sprite per reaction; Revert returns a reaction to the default. The theme applies once its Currently active toggle is On.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Customization policies › policy › Customize meeting visuals › Edit meeting themes › Custom reactions › Upload <a href="https://learn.microsoft.com/microsoftteams/meeting-themes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which groups of organisers get a customization policy and its branded reactions</strong><br><small>Group</small><br><small class="controls__note">Assign to users or groups with a Teams Premium licence. Teams Premium licensed users get the global default policy unless a custom policy applies.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Customization policies › Group policy assignment › Add group <a href="https://learn.microsoft.com/microsoftteams/assign-policies-users-and-groups" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Grant-CsTeamsMeetingBrandingPolicy -Group &lt;group&gt; -PolicyName &lt;policy name&gt; -Rank &lt;rank&gt;</code> <a href="https://learn.microsoft.com/powershell/module/teams/grant-csteamsmeetingbrandingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can disable branded reactions for a meeting in Meeting options</strong><br><small>User</small><br><small class="controls__note">The default policy value is $false, which prevents organisers from disabling branded reactions through Meeting options.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingBrandingPolicy -Identity &lt;policy name&gt; -EnableMeetingOptionsBrandedReactionsOverride $true</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsmeetingbrandingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether organisers can turn off the meeting theme for a meeting</strong><br><small>User</small><br><small class="controls__note">When organisers turn the theme off, the meeting reverts to the default Teams theme. Whether this also removes branded reactions is not stated.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Customization policies › policy › Allow organizer to control meeting theme <a href="https://learn.microsoft.com/microsoftteams/meeting-themes" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingBrandingPolicy -Identity &lt;policy name&gt; -EnableMeetingOptionsThemeOverride $true</code> <a href="https://learn.microsoft.com/powershell/module/teams/set-csteamsmeetingbrandingpolicy" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether meeting reactions are on by default in organisers' Meeting options</strong><br><small>User</small><br><small class="controls__note">Sets the default only; organisers can change it for each meeting and event. Applies to reactions generally, not only branded ones.</small></td><td data-label="Admin UI"><strong>Teams admin center</strong><br>Meetings › Meeting policies › policy › Meeting engagement › Reactions <a href="https://learn.microsoft.com/microsoftteams/manage-reactions-meetings" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>PowerShell</strong><br><code>Set-CsTeamsMeetingPolicy -Identity &lt;policy name&gt; -AllowMeetingReactions Disabled</code> <a href="https://learn.microsoft.com/microsoftteams/manage-reactions-meetings" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

Branded reactions are set in the Teams meeting customization policy, which PowerShell manages through the `CsTeamsMeetingBrandingPolicy` cmdlets. The meeting policy **Reactions** setting only sets the default for reactions in organisers' Meeting options, and organisers can change it per meeting. Uploading images is documented only in the Teams admin center; `Set-CsTeamsMeetingBrandingPolicy` cannot upload images. Microsoft Learn documents no Teams admin center setting for the branded-reactions override at the time of writing (December 2026), only the PowerShell parameter. Customization policies can be assigned to users or groups with a Teams Premium licence. Microsoft's prerequisites name an admin with access to the Teams admin center, without naming a specific role.

## Open questions

- Does an organiser turning the **Meeting theme** meeting option off also remove branded reactions, or does that need the separate branded-reactions override? Watch the meeting themes page.
- Will the Teams admin center get a toggle for `EnableMeetingOptionsBrandedReactionsOverride`, or does it stay PowerShell-only? Watch the Teams admin release notes.
- Do branded reactions appear for participants on web and mobile, given that the roadmap lists Desktop and the themes page says theme images aren't visible on mobile clients?
- Which Teams admin role does Microsoft require to upload reaction images to a customization policy?

<!-- rationale
risk: Low. Nothing changes until an admin uploads images; the main exposure is that every participant, including guests and anonymous users, can see the uploaded images and their URLs.
cost: Medium. Organisers need a Teams Premium add-on licence on top of their Teams licence; tenants that already assign Teams Premium get branded reactions as part of meeting themes.
impact: Low. No one notices until an admin uploads reactions; after that, participants in meetings run by organisers under that customization policy see the branded images.
-->

<!-- verifier-findings (2026-12-06, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[3].note; rendered controls table / behaviour: When organisers turn the theme off, the meeting reverts to the default Teams theme, without a qualification for meetings already in progress. | Found: Meeting themes aren't disabled for meetings and events that are in progress. To apply changes, your users must end the call and restart the meeting or event. | Fix: Replace the first sentence of controls[3].note and its rendered table note with: 'When organisers turn off meeting themes, the meeting reverts to the default Teams theme; for meetings and events already in progress, users must end the call and restart for the change to apply.' Keep the separate uncertainty about branded reactions. Source: https://learn.microsoft.com/microsoftteams/meeting-themes. | Source: https://learn.microsoft.com/microsoftteams/meeting-themes
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature does not read or act on meeting content. | Found: Searched: Teams branded meeting reactions read meeting content data access. Opened meeting-themes; read reactions and meeting SDK search excerpts. Microsoft describes replacing reaction images, but does not state this data-access or processing exclusion. | Fix: Remove 'It does not read or act on meeting content.' Keep the supported description that branded reactions replace reaction images.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; rendered controls table / admin-path: Reaction images are uploaded at Teams admin center > Meetings > Customization policies > policy > Customize meeting visuals > Edit meeting themes > Custom reactions > Upload. | Found: In the left navigation of the Teams admin center, expand Meetings, and then select Customization policies. In the Meeting themes pane, under Custom reactions, select Upload next to the reaction you want to customize. | Fix: Include the omitted pane heading: 'Meetings > Customization policies > policy > Customize meeting visuals > Edit meeting themes > Meeting themes > Custom reactions > Upload', in controls[0].ui.path and its rendered table row. | Source: https://learn.microsoft.com/microsoftteams/meeting-themes
- [supported, minor] What's changing; Why it matters; Cost and licensing; Scope; rationale: impact / behaviour: Anyone joining themed meetings can see themes, including non-Premium internal users, guests, external users and anonymous users. | Found: anyone can view the themes that are applied to a meeting or event. ... Users with high-contrast device settings can't see meeting themes. | Fix: Qualify the broad viewer statement in What's changing with: 'Users with high-contrast device settings continue to see the default Teams meeting experience.' Source: https://learn.microsoft.com/microsoftteams/meeting-themes. Attendee licensing and the public visibility warning can remain. | Source: https://learn.microsoft.com/microsoftteams/meeting-themes
- [supported, minor] Risk assessment: Data exposure / admin-path: Microsoft directs admins to remove displayed theme images through Meeting customization policy > theme > Delete theme. | Found: To remove images from a meeting theme, go to the Meeting customization policy in the Teams admin center, select the chosen meeting theme, and select Delete theme. | Fix: Replace the abbreviated parenthetical with 'Teams admin center > Meetings > Customization policies > policy > theme > Delete theme', using the navigation and deletion instructions at https://learn.microsoft.com/microsoftteams/meeting-themes. | Source: https://learn.microsoft.com/microsoftteams/meeting-themes
-->
