---
kind: "concept"
title: "Release channels for model-driven apps: when do users get new features?"
slug: "release-channels"
summary: "Release channels (Monthly or Semi-annual) decide when generally available, user-facing features reach model-driven apps. Administrators set them per environment, app or user to pace change and testing."
created: "2026-11-28"
updated: "2026-12-19"
version: 4
tags: ["release-channels","model-driven-apps","power-apps","dynamics-365","power-platform-admin-center","dataverse","user-experience","adoption"]
covers: []
sources:
  - title: "Release channels for your model-driven app"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-overview"
    kind: "learn"
  - title: "Change release channels for model-driven apps"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change"
    kind: "learn"
  - title: "Manage behavior settings"
    url: "https://learn.microsoft.com/power-platform/admin/settings-behavior"
    kind: "learn"
  - title: "User channel override"
    url: "https://learn.microsoft.com/power-platform/admin/user-channel-override"
    kind: "learn"
  - title: "Organization table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    kind: "learn"
  - title: "User Settings (UserSettings) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/usersettings"
    kind: "learn"
  - title: "Power Apps licensing FAQs"
    url: "https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq"
    kind: "learn"
  - title: "Configure new Standard and Deferred release options for Microsoft 365"
    url: "https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options"
    kind: "learn"
  - title: "Overview of update channels for Microsoft 365 Apps"
    url: "https://learn.microsoft.com/microsoft-365-apps/updates/overview-update-channels"
    kind: "learn"
  - title: "SaveSettingValue Action"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue"
    kind: "learn"
  - title: "Get or update a setting value using client API"
    url: "https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/get-update-setting-value-using-code"
    kind: "learn"
  - title: "Use Web API actions"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/use-web-api-actions"
    kind: "learn"
  - title: "What are model-driven apps in Power Apps?"
    url: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-driven-app-overview"
    kind: "learn"
  - title: "About dialog for model-driven apps"
    url: "https://learn.microsoft.com/power-apps/user/about-dialog"
    kind: "learn"
  - title: "Get started with the Microsoft Frontier Program"
    url: "https://learn.microsoft.com/microsoft-365/change-management/get-started-frontier?view=o365-worldwide"
    kind: "learn"
  - title: "Opt in to early access updates"
    url: "https://learn.microsoft.com/power-platform/admin/opt-in-early-access-updates"
    kind: "learn"
related: ["power-apps-modern-refreshed-look-for-embedded-model-driven-apps","power-apps-modern-refreshed-look-for-the-mail-app","m365-apps-cloud-update-enhanced-rollout-waves","sharepoint-lists-refreshed-user-experience","frontier-program","licensing","managed-environments"]
controls:
  - governs: "Environment release channel for apps on Auto in Dynamics 365 environments"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Product > Behavior > Model-driven app release channel"
      docs: "https://learn.microsoft.com/power-platform/admin/settings-behavior"
    api:
      kind: "rest"
      call: "PATCH /organizations(<organizationid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization"
    note: "System Administrator role or equivalent. Dataverse Web API; the request body sets releasechannel (0 Auto, 1 Monthly, 3 Semi-annual)."
  - governs: "Release channel of one model-driven app, overriding the environment"
    scope: "app"
    ui:
      surface: "Power Apps (maker)"
      path: "Solutions > solution > app > Settings > General > Advanced settings > App release channel"
      docs: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change"
    api:
      kind: "rest"
      call: "POST /api/data/v9.2/SaveSettingValue"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue"
    note: "Maker-side; save and publish. Values 0 Auto, 1 Monthly, 3 Semi-annual. API body: SettingName is the App channel definition unique name, Value the channel as a string, AppUniqueName the target app unique name."
  - governs: "Whether newly created apps default to Monthly or Auto"
    scope: "environment"
    ui:
      surface: "Power Apps (maker)"
      path: "Solutions > solution > Add existing > More > Setting > Allow new app channel default > Add > Allow new app channel default > New environment value"
      docs: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change"
    api:
      kind: "rest"
      call: "POST /api/data/v9.2/SaveSettingValue"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue"
    note: "Defaults to Yes (new apps Monthly). API body: SettingName is the Allow new app channel default definition unique name, Value the override as a string."
  - governs: "Release channel for one user, overriding app and environment"
    scope: "user"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Users > See all > user > Model apps channel > Change channel > User channel override"
      docs: "https://learn.microsoft.com/power-platform/admin/user-channel-override"
    api:
      kind: "rest"
      call: "PATCH /usersettingscollection(<systemuserid>)"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/usersettings"
    note: "Admins only. Dataverse Web API; the request body sets releasechannel (0 None, 1 Semi-annual, 2 Monthly override)."
  - governs: "Standard or Deferred release for Microsoft 365 services (separate mechanism)"
    scope: "tenant"
    ui:
      surface: "Microsoft 365 admin center"
      path: "Settings > Org settings > Organization profile > Release preferences > Standard release or Deferred release"
      docs: "https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options"
    api: null
    note: "Not a model-driven app setting. Rolling out from mid-November 2026; 10,000-user exception limit, counting individual and security-group users. Deferred release and Frontier are not available in government cloud environments."
confidence: "high"
dependents: 11
changes:
  - date: "2026-11-28"
    note: "New concept page: Monthly and Semi-annual release channels for model-driven apps, their order of precedence and the controls at each level."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-28"
    note: "Corrected: environment channel row limited to apps on Auto in Dynamics 365 environments; SaveSettingValue added for app channel and new-app default; 10,000-user exception limit restated; refresh timing clarified; two sources added."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 2 of 98 statements contradicted, 1 unconfirmed; taken offline until corrected"
  - date: "2026-11-29"
    note: "Corrected: the new-app default path now includes Add and reopening the setting; removed the unsupported claim that omitting AppUniqueName sets an environment override; checklist trimmed to rows in the controls table."
  - date: "2026-11-29"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 95 statements confirmed"
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 107 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-12-19"
    note: "Corrected: Microsoft 365 release preferences now note that Deferred release and Frontier are not available in government cloud environments; source added for the mid-November 2026 rollout."
  - date: "2026-12-19"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 114 statements not yet confirmed"
  - date: "2026-12-23"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 113 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-12-23"
  version: 4
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 113
  confirmed: 112
  unconfirmed: 0
  contradicted: 1
  attempts: 1
  hash: "46571f57cbf004c4ec4c26811bd3cc4e"
---

## What it is

A **release channel** decides how often the users of model-driven apps (the Dataverse-based apps built in Power Apps, including Dynamics 365 apps) get new features that change what they see. There are two cadences, **Monthly** and **Semi-annual**. Both deliver generally available features; neither is a preview or early access programme.

| | Monthly channel | Semi-annual channel |
|---|---|---|
| New user-facing features | Each month, with a one-week advance notification period | Twice a year, early April and early October |
| Build | The first weekly release of each month | `YY03.3` and `YY09.3` (for example, `2609.3`) |

Each release reaches regions in groups on successive weekends, roughly five weeks in all. The monthly channel is cumulative: it holds the latest semi-annual release plus each month's features, though a monthly feature can miss the next semi-annual release. Security and non-end-user-impacting changes keep arriving with the weekly releases on either channel. The channel controls feature availability only; it does not change the environment's database version or its platform and application versions.

### Where it is set

Release channel can be set for an environment, an app or a user, and for one browser tab. Microsoft checks them in this order, and the first one set decides:

1. the URL parameter on the browser tab (`&channel=semiannual` or `&channel=monthly`);
2. the user channel override, set by an admin;
3. the app release channel, if not **Auto**, set by a maker;
4. the environment release channel, if not **Auto**, set in the Power Platform admin center (in Power Platform environments, an app on **Auto** uses Monthly regardless of the environment setting; set the app channel explicitly to use Semi-annual);
5. if app and environment are both **Auto**, the Monthly channel.

Users see the build in the app under **Settings** > **About**. The setting applies to model-driven apps; Dynamics 365 Contact Center and Microsoft Copilot Studio have separate release and update processes. [Early access](https://learn.microsoft.com/power-platform/admin/opt-in-early-access-updates) is an overlay on the configured channel, not a channel of its own.

**Other uses of the term.** Microsoft says the idea came from Microsoft 365 channels, which have their own settings. Microsoft 365 Apps has three primary *update channels*; Monthly Enterprise Channel updates are released on the second Tuesday of the month (see [cloud update rollout waves](/features/m365-apps-cloud-update-enhanced-rollout-waves/)). Microsoft 365 services use *release preferences*: **Standard release**, the default, delivers features as soon as they are generally available, and **Deferred release** is the alternative for organisations that need more time; pre-release access is the [Frontier program](/concepts/frontier-program/). Deferred release and Frontier are not available in government cloud environments.

## Why it matters

The channel is how an organisation paces user-facing change in model-driven apps: Monthly for small, predictable changes that makers validate every month, Semi-annual where users need more training and testing before each change. Left alone, the answer is Monthly. **Auto** uses the Monthly channel for Power Platform and Dynamics 365 environments, and newly created model-driven apps default to **Monthly**.

Setting the environment to **Semi-annual** is not enough on its own. An app's own channel outranks the environment's, and Microsoft lists Dynamics 365 apps that use the **Monthly** app release channel, among them Sales Hub, Customer Service workspace and Field Service. In Power Platform environments, apps left on **Auto** use Monthly whatever the environment says. An administrator who changes only the environment setting should expect some apps to keep changing every month; Microsoft's advice for staying on Semi-annual is to set those apps to **Semi-annual** and deploy them to every environment as a managed solution.

## Cost and licensing

Microsoft's release-channel pages publish no licence, meter or charge for the setting itself. The apps it governs are licensed as usual: every user who runs a model-driven app needs a licence that provides Power Apps premium use rights (see the [Power Apps licensing FAQs](https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq) and [Licensing](/concepts/licensing/)).

The cost to plan for is staff time. On the Monthly channel, Microsoft says each monthly release should be validated before it is automatically enabled for users, so makers and testers need a monthly slot.

## Risks and limits

- **Auto means Monthly.** An environment or app nobody has set follows the monthly cadence, so users get user-facing changes every month.
- **App channel beats environment channel.** An app set to **Monthly** stays monthly in a **Semi-annual** environment, and the Dynamics 365 apps Microsoft lists use **Monthly**.
- **New apps default to Monthly.** The app setting **Allow new app channel default** defaults to **Yes**; set it to **No** and new apps are created with **Auto**.
- **Moving back to Semi-annual can remove features.** Features available only through the monthly channel might no longer be visible until they reach a semi-annual release.
- **Solution imports can change the channel.** A solution can carry app channel settings that change the effective channel in the destination environment; affected apps must be republished.
- **Any user can switch a tab.** The `&channel=` URL parameter outranks every other setting, including the user override, so the channel sets what users get by default rather than restricting what a user can open.
- **Changes are not instant.** The change-channel guide says to refresh the browser tab twice after an environment change; the Behavior settings reference describes the switch as taking one to two browser refreshes.
- **Not every value is for production.** App release value `2` is for internal testing and isn't supported for production usage; in the Organization table, value `2` is labelled **Microsoft Inner channel**.
- **Mismatched environments mislead testing.** Microsoft advises keeping development, test and production environments on the same release channel; a test environment on another channel validates a different feature set.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Environment release channel for apps on Auto in Dynamics 365 environments</strong><br><small>Environment</small><br><small class="controls__note">System Administrator role or equivalent. Dataverse Web API; the request body sets releasechannel (0 Auto, 1 Monthly, 3 Semi-annual).</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Behavior › Model-driven app release channel <a href="https://learn.microsoft.com/power-platform/admin/settings-behavior" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /organizations(&lt;organizationid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Release channel of one model-driven app, overriding the environment</strong><br><small>App</small><br><small class="controls__note">Maker-side; save and publish. Values 0 Auto, 1 Monthly, 3 Semi-annual. API body: SettingName is the App channel definition unique name, Value the channel as a string, AppUniqueName the target app unique name.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Solutions › solution › app › Settings › General › Advanced settings › App release channel <a href="https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /api/data/v9.2/SaveSettingValue</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether newly created apps default to Monthly or Auto</strong><br><small>Environment</small><br><small class="controls__note">Defaults to Yes (new apps Monthly). API body: SettingName is the Allow new app channel default definition unique name, Value the override as a string.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Solutions › solution › Add existing › More › Setting › Allow new app channel default › Add › Allow new app channel default › New environment value <a href="https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /api/data/v9.2/SaveSettingValue</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Release channel for one user, overriding app and environment</strong><br><small>User</small><br><small class="controls__note">Admins only. Dataverse Web API; the request body sets releasechannel (0 None, 1 Semi-annual, 2 Monthly override).</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Users › See all › user › Model apps channel › Change channel › User channel override <a href="https://learn.microsoft.com/power-platform/admin/user-channel-override" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /usersettingscollection(&lt;systemuserid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/usersettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Standard or Deferred release for Microsoft 365 services (separate mechanism)</strong><br><small>Tenant</small><br><small class="controls__note">Not a model-driven app setting. Rolling out from mid-November 2026; 10,000-user exception limit, counting individual and security-group users. Deferred release and Frontier are not available in government cloud environments.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Release preferences › Standard release or Deferred release <a href="https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Roles.** The environment setting needs the System Administrator security role or equivalent permissions. Only admins can set a user channel override. Makers set app channels in the app designer or through solution settings.
- **Order.** URL parameter, then user override, then app channel (if not **Auto**), then environment channel (if not **Auto**), then Monthly. In Power Platform environments, an app on Auto uses Monthly regardless of the environment setting; set the app channel explicitly to use Semi-annual.
- **Values differ by table.** In the Organization table, `releasechannel` takes 0 **Auto**, 1 **Monthly channel**, 3 **Semi-annual channel**. In the UserSettings table it takes 0 **None**, 1 **Semi-annual channel override**, 2 **Monthly channel override**.
- **Watching.** The environment's user list in the Power Platform admin center shows each user's **Model apps channel**, based on the environment channel and the user override but not the app channel, which is checked in the app under **Settings** > **About**. Microsoft's release-channel pages describe no audit event for a channel change.

## What to check

- Open each production environment's **Behavior** settings and note whether **Model-driven app release channel** is **Auto**, **Monthly** or **Semi-annual**.
- Review the app release channel of Dynamics 365 and custom apps in environments meant to stay on **Semi-annual**.
- Decide whether **Allow new app channel default** should stay **Yes** in each environment.
- List users with a user channel override and confirm each is still intended.
- Confirm development, test and production environments use the same channel.
- Book a monthly validation slot for environments on **Monthly**.

## Open questions

- Does Dataverse auditing of the Organization or UserSettings table record who changed a release channel, and where would that appear?
- Will Microsoft publish a Power Platform API or PowerShell cmdlet for the environment release channel, alongside the Dataverse Web API update?
- Which setting definition unique name identifies App channel in this environment?
- Why do the Organization and UserSettings tables number the channels differently, and which values does each update accept?

<!-- verifier-findings (2026-12-23, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[4].note; What it is, Other uses of the term; Governance controls, row 5 / availability: Deferred release is not available in government cloud environments. | Found: For customers in GCC, GCC High, and DoD environments, Standard release and Deferred release are the supported release options following the retirement of Targeted release. | Fix: In controls[4].note, its rendered table note and What it is, replace 'Deferred release and Frontier are not available in government cloud environments.' with 'For GCC, GCC High and DoD, Standard release and Deferred release are supported following Targeted release retirement; government-cloud admins can configure them through the unified release preferences experience in February 2027. Frontier is currently unavailable in government clouds.' The availability and February 2027 qualification are documented at https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui / admin-path: The environment channel is at Power Platform admin center > Manage > Environments > environment > Settings > Product > Behavior > Model-driven app release channel. | Found: In the command bar, select **Settings**. 6. Expand **Product**, and then select **Behavior**. | Fix: In controls[0].ui.path and the corresponding rendered table cell, include the Release channel section heading: 'Manage > Environments > environment > Settings > Product > Behavior > Release channel > Model-driven app release channel'. The cited page places the setting under that heading; no selectable intermediate step is wrong or missing. | Source: https://learn.microsoft.com/power-platform/admin/settings-behavior
-->
