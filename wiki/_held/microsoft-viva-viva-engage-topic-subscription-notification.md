---
title: "Viva Engage: subscribe to a topic to get bell notifications for tagged posts"
slug: "microsoft-viva-viva-engage-topic-subscription-notification"
roadmapId: 395940
topic: "modern-work"
products: ["Microsoft Viva"]
summary: "Viva Engage users can subscribe to a topic and get an Engage bell notification when a post is tagged with it. Each user opts in, and Microsoft Learn documents no admin setting for it, so the only work is explaining it to users."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["GCC"]
platforms: ["Teams and Surface Devices","Web"]
targetDate: "September CY2024"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "user-opt-in"
action: "none"
licensing:
  model: "included"
  notes: "Topics and Hashtags are listed as available in the Viva Engage service description, and the Viva Engage Core service plan, which comes with Microsoft 365, enables Engage core experiences. No licence or price specific to topic notifications is published."
audiences: ["m365-admin","change-adoption"]
tags: ["viva-engage","user-experience","notifications","gcc"]
sources:
  - title: "Admin tasks for Answers in Viva Engage"
    url: "https://learn.microsoft.com/viva/engage/eac-answers-admin-scenarios"
    kind: "learn"
  - title: "Viva Engage service description"
    url: "https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description"
    kind: "learn"
  - title: "Viva Engage setup requirements"
    url: "https://learn.microsoft.com/viva/engage/setup"
    kind: "learn"
  - title: "Configure the Viva Engage tenant"
    url: "https://learn.microsoft.com/viva/engage/configure-your-viva-engage-network/configure-viva-engage"
    kind: "learn"
  - title: "Control access to features in Microsoft 365"
    url: "https://learn.microsoft.com/viva/feature-access-management"
    kind: "learn"
  - title: "Legacy Viva Engage (Yammer) Core APIs"
    url: "https://learn.microsoft.com/rest/api/yammer/yammer-core-apis"
    kind: "learn"
  - title: "/subscriptions - Post"
    url: "https://learn.microsoft.com/rest/api/yammer/subscriptions"
    kind: "learn"
  - title: "Manage GDPR data subject requests in Viva Engage Enterprise"
    url: "https://learn.microsoft.com/viva/engage/manage-security-and-compliance/gdpr-requests-in-viva-engage-enterprise"
    kind: "learn"
  - title: "Export and manage Viva Engage data"
    url: "https://learn.microsoft.com/viva/engage/eac-as-manage-data"
    kind: "learn"
  - title: "Manage Viva Engage experiences in Microsoft Teams"
    url: "https://learn.microsoft.com/microsoftteams/teams-viva-experiences"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 395940"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=395940"
    kind: "roadmap"
videos: []
related: ["microsoft-viva-engage-community-feed-improvements","microsoft-viva-new-post-creation-experience-in-viva-enage"]
controls:
  - governs: "Tenant-wide switch for topic subscription notifications"
    scope: "tenant"
    ui: null
    api: null
    note: "Each user decides whether to subscribe by selecting the plus (+) sign on a topic."
  - governs: "Which topics exist in Answers, including removing a topic and all its applications"
    scope: "tenant"
    ui:
      surface: "Viva Engage"
      path: "Answers > Topics to follow > Discover more topics > topic > ellipsis icon (...)"
      docs: "https://learn.microsoft.com/viva/engage/eac-answers-admin-scenarios"
    api: null
    note: "Engage admin or Answers admin role. Removing a topic also removes all applications of the topic and can't be undone."
confidence: "medium"
created: "2026-12-04"
updated: "2026-12-20"
roadmapModified: "2026-11-19T01:58:21"
changes:
  - date: "2026-12-04"
    note: "New briefing: per-user topic subscriptions in Viva Engage, how they differ from following, and the absence of an admin setting."
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 39 statements not yet confirmed"
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 0 of 53 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-12-20"
    note: "Corrected Why it matters: removed the unsupported statement that topic notifications change neither data access nor spend."
  - date: "2026-12-20"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 51 statements contradicted, 1 unconfirmed; taken offline until corrected"
version: 2
verification:
  status: "held"
  date: "2026-12-20"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 51
  confirmed: 49
  unconfirmed: 1
  contradicted: 1
  attempts: 2
  hash: "a9a4eaaf95d4f195ab4f612667665aaf"
---

## What's changing

Viva Engage users can subscribe to a topic and receive a Viva Engage bell notification when a new post is tagged with that topic, or when the topic is added to an existing post. That is how the roadmap item describes the feature.

Microsoft Learn describes the behaviour in its admin guide for Answers in Viva Engage, which separates two actions that look alike. **Following** a topic, by selecting the Bell icon, brings changes to that topic into the user's Viva Engage feed, but the user receives no notifications about them. **Subscribing**, by selecting the plus (+) sign, sends the user notifications *in Engage* when a post is tagged with the topic or the topic is added to a post. Subscribing is each user's own choice.

The roadmap item shows the feature as Launched, in General Availability, with a target of September CY2024, on the Web and Teams and Surface Devices platforms, and lists GCC among its clouds.

## Why it matters

For a service owner, this is a change in how people learn about posts. It gives Answers and community owners a way to reach the people who care about a subject without sending an announcement, and it gives users one more source of notifications to manage. The likeliest support issue is the icons: on the Learn page the Bell icon follows a topic for the feed only, and the plus sign is what turns on notifications, which is the reverse of what many users will expect from a bell.

Because subscribing is each user's choice, users who never select the plus sign get no topic notifications if nobody acts. Administrators should not expect to manage this for people: Microsoft's guidance on data subject requests in Viva Engage says of user settings, including notification settings, that an admin can't change them for a user.

## Risk assessment

**Data exposure**
- The feature notifies subscribers about posts tagged with a topic. Microsoft Learn does not describe how these notifications treat posts in private communities; see Open questions.

**Security & identity**
- No identity change is described for this feature; it is a choice each user makes in Viva Engage.

**Autonomy & actions**
- As described, the feature sends a bell notification and takes no action on content.

**Change & support**
- Users who follow a topic with the Bell icon and expect notifications will not get them until they also subscribe with the plus sign; expect questions to the helpdesk.
- Removing a topic from Answers also removes all applications of the topic, and the action can't be undone; check with community owners first.
- The per-user Viva Engage data export does not include followed topics or user notifications, so it is not a way to see who receives topic notifications.

## Cost and licensing

**Licence.** The [Viva Engage service description](https://learn.microsoft.com/office365/servicedescriptions/viva-engage-service-description/viva-engage-service-description) lists Topics and Hashtags as available in its Small Business, Enterprise and Education columns. The [Viva Engage setup requirements](https://learn.microsoft.com/viva/engage/setup) page says the Viva Engage Core service plan, which comes with Microsoft 365, enables Engage core experiences and the Answers in Viva core experiences. Where a tenant enforces Viva Engage licensing, each user needs a Microsoft 365 licence and a Viva Engage Core Service Plan. Neither page names topic notifications, and no licence specific to them is published.

**Meter.** The service description publishes no meter or charge for topic notifications.

**Indirect costs.** Time to explain following versus subscribing to users, community managers and support staff.

## Scope

- **Users:** any Viva Engage user who subscribes to a topic. When an admin creates a topic in Answers, all network users with correct licensing see it and can use it.
- **Roles:** administering Answers, including creating, editing and removing topics, requires the Engage admin or Answers admin role. A Global administrator designates an Answers admin by adding a Knowledge manager in Microsoft Entra ID.
- **Clouds:** the roadmap item lists GCC. The Learn page on Viva Engage experiences in Teams says those experiences aren't available for tenants that don't support the Engage app, such as special clouds, GCC and GCC-H.
- **Platforms:** the roadmap item lists Web and Teams and Surface Devices; the Answers admin page describes the notifications as arriving in Engage.
- **Status:** Launched, General Availability, target September CY2024.

## Governance guidance

### Before rollout
- Explain in Viva Engage adoption material that the Bell icon follows a topic for the feed, and the plus (+) sign subscribes to notifications for it.
- Agree with Answers admins which topics to promote for subscription, since a topic an admin creates appears for all network users with correct licensing.

### At rollout
- Ask community managers to tag posts with the agreed topics consistently, so subscribers are notified about the posts they expect.
- Brief the helpdesk that users manage their own notification settings and that Microsoft's guidance says an admin can't change them for a user.

### After rollout
- Check with community owners before removing a topic in Answers, because removal deletes every application of the topic and can't be undone.
- Track helpdesk questions about missing topic notifications to see whether users are following rather than subscribing.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Tenant-wide switch for topic subscription notifications</strong><br><small>Tenant</small><br><small class="controls__note">Each user decides whether to subscribe by selecting the plus (+) sign on a topic.</small></td><td data-label="Admin UI"><em class="controls__gap">Not yet documented</em></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Which topics exist in Answers, including removing a topic and all its applications</strong><br><small>Tenant</small><br><small class="controls__note">Engage admin or Answers admin role. Removing a topic also removes all applications of the topic and can't be undone.</small></td><td data-label="Admin UI"><strong>Viva Engage</strong><br>Answers › Topics to follow › Discover more topics › topic › ellipsis icon (...) <a href="https://learn.microsoft.com/viva/engage/eac-answers-admin-scenarios" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

Microsoft Learn documents no tenant or per-user admin setting for topic subscription notifications at the time of writing (December 2026). The Viva Engage tenant settings list one notification setting, which allows immediate email delivery for community announcements, and Viva Feature Access Management lists AI Summarization as its only Viva Engage feature. Topic management needs the Engage admin or Answers admin role.

The legacy Viva Engage (Yammer) REST API documents `POST subscriptions` and `DEL subscriptions` with a target type of "user" or "topic", which subscribe or unsubscribe the current user. The reference does not say whether this is the plus-sign subscription that sends notifications or the Bell-icon follow, and it acts for the signed-in user rather than as an admin control.

## Open questions

- Do topic subscription notifications reach the Teams Activity feed or email as well as the Viva Engage bell? Watch the Answers admin page on Microsoft Learn.
- How are notifications handled for a post in a private community tagged with a topic that non-members have subscribed to?
- Is topic subscription available to users without Answers in Viva, given that Learn describes it only on the Answers admin page?
- Does the Teams page's statement that Engage experiences in Teams aren't available in GCC cover topic notifications, when the roadmap lists GCC and Teams?
- Will Microsoft add an admin setting or report for topic subscriptions? Watch Message center and the Viva Engage admin center documentation.

<!-- rationale
risk: Low. Nothing happens until a user subscribes to a topic, and what the feature adds is a bell notification inside Viva Engage.
cost: Low. Topics and Hashtags are listed for Small Business, Enterprise and Education plans in the Viva Engage service description, and no separate licence or meter is published; the cost is explaining the feature to users.
impact: Low. The notifications go to users who choose to subscribe to a topic; following a topic, by contrast, sends none.
-->

<!-- verifier-findings (2026-12-20, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [unsupported, major] Risk assessment: Autonomy & actions / behaviour: The feature takes no action on content. | Found: Searched: Viva Engage topic subscription notifications private communities permissions identity content actions. Read roadmap and Answers admin guide; they describe notifications but do not state that the feature takes no action on content. | Fix: Replace 'As described, the feature sends a bell notification and takes no action on content.' with 'The roadmap describes the feature as sending a Viva Engage bell notification.'
- [contradicted, blocker] Open questions: availability without Answers / absence: Microsoft Learn describes topic subscription only on the Answers admin page. | Found: Viva Engage supports a simplified topics experience as a subset of Answers. Licensed users can subscribe to topics in Answers' Discover new topics panel. | Fix: Replace the open question with 'Is topic subscription available to users without Answers in Viva?' Remove the assertion that Learn describes subscription only on the Answers admin page. | Source: https://learn.microsoft.com/viva/engage/eac-answers-faq
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] front matter: licensing.model and licensing.notes; Cost and licensing / licensing: The licensing model is included, based on Topics and Hashtags availability and the Microsoft 365 Viva Engage Core service plan. | Found: Viva Engage Core or Yammer enterprise | Engage core experiences and the Answers in Viva core experiences ... | Microsoft 365 | Fix: Keep the product-level Core licensing description, but add: 'The Answers FAQ says the Answers experience requires the Viva Engage Knowledge service plan and describes topic subscription within Answers for licensed users; this differs from the setup page's reference to Answers core experiences.' Cite https://learn.microsoft.com/viva/engage/eac-answers-faq. Do not resolve that difference by assuming all Core users can access the Answers subscription screen. | Source: https://learn.microsoft.com/viva/engage/setup
-->
