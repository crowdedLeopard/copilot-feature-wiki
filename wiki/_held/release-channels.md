---
kind: "concept"
title: "Release channels for model-driven apps: when do users get new features?"
slug: "release-channels"
summary: "Release channels (Monthly or Semi-annual) decide when generally available, user-facing features reach model-driven apps. Administrators set them per environment, app or user to pace change and testing."
created: "2026-11-28"
updated: "2026-11-28"
version: 1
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
related: ["power-apps-modern-refreshed-look-for-embedded-model-driven-apps","power-apps-modern-refreshed-look-for-the-mail-app","m365-apps-cloud-update-enhanced-rollout-waves","sharepoint-lists-refreshed-user-experience","frontier-program","licensing","managed-environments"]
controls:
  - governs: "Release channel for every model-driven app on Auto in the environment"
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
    api: null
    note: "Maker-side; save and publish the app. Values: 0 Auto, 1 Monthly, 3 Semi-annual."
  - governs: "Whether newly created apps default to Monthly or Auto"
    scope: "environment"
    ui:
      surface: "Power Apps (maker)"
      path: "Solutions > solution > Add existing > More > Setting > Allow new app channel default > New environment value"
      docs: "https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change"
    api: null
    note: "Defaults to Yes (new apps set to Monthly). Can be shipped in a solution to several environments."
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
    note: "Not a model-driven app setting. Unified release preferences rolling out from mid-November 2026; up to 10,000 user or group exceptions."
confidence: "high"
dependents: 7
changes:
  - date: "2026-11-28"
    note: "New concept page: Monthly and Semi-annual release channels for model-driven apps, their order of precedence and the controls at each level."
  - date: "2026-11-28"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 5 of 81 statements contradicted, 0 unconfirmed; taken offline until corrected"
verification:
  status: "held"
  date: "2026-11-28"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 81
  confirmed: 76
  unconfirmed: 0
  contradicted: 5
  attempts: 1
  hash: "efbc4c89421fcb02548b9f5e1806ba4a"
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
4. the environment release channel, if not **Auto**, set in the Power Platform admin center;
5. if app and environment are both **Auto**, the Monthly channel.

Users see the build in the app under **Settings** > **About**. The setting applies to model-driven apps; Dynamics 365 Contact Center and Microsoft Copilot Studio have separate release and update processes. [Early access](https://learn.microsoft.com/power-platform/admin/opt-in-early-access-updates) is an overlay on the configured channel, not a channel of its own.

**Other uses of the term.** Microsoft says the idea came from Microsoft 365 channels, which have their own settings. Microsoft 365 Apps has three primary *update channels*; Monthly Enterprise Channel updates are released on the second Tuesday of the month (see [cloud update rollout waves](/features/m365-apps-cloud-update-enhanced-rollout-waves/)). Microsoft 365 services use *release preferences*: **Standard release**, the default, delivers features as soon as they are generally available, and **Deferred release** is the alternative for organisations that need more time; pre-release access is the [Frontier program](/concepts/frontier-program/).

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
- **Changes are not instant.** After an environment change a user must refresh the browser tab twice to pick up the new channel.
- **Not every value is for production.** App release value `2` is for internal testing and isn't supported for production usage; in the Organization table, value `2` is labelled **Microsoft Inner channel**.
- **Mismatched environments mislead testing.** Microsoft advises keeping development, test and production environments on the same release channel; a test environment on another channel validates a different feature set.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Release channel for every model-driven app on Auto in the environment</strong><br><small>Environment</small><br><small class="controls__note">System Administrator role or equivalent. Dataverse Web API; the request body sets releasechannel (0 Auto, 1 Monthly, 3 Semi-annual).</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Product › Behavior › Model-driven app release channel <a href="https://learn.microsoft.com/power-platform/admin/settings-behavior" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /organizations(&lt;organizationid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/organization" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Release channel of one model-driven app, overriding the environment</strong><br><small>App</small><br><small class="controls__note">Maker-side; save and publish the app. Values: 0 Auto, 1 Monthly, 3 Semi-annual.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Solutions › solution › app › Settings › General › Advanced settings › App release channel <a href="https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether newly created apps default to Monthly or Auto</strong><br><small>Environment</small><br><small class="controls__note">Defaults to Yes (new apps set to Monthly). Can be shipped in a solution to several environments.</small></td><td data-label="Admin UI"><strong>Power Apps (maker)</strong><br>Solutions › solution › Add existing › More › Setting › Allow new app channel default › New environment value <a href="https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Release channel for one user, overriding app and environment</strong><br><small>User</small><br><small class="controls__note">Admins only. Dataverse Web API; the request body sets releasechannel (0 None, 1 Semi-annual, 2 Monthly override).</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Users › See all › user › Model apps channel › Change channel › User channel override <a href="https://learn.microsoft.com/power-platform/admin/user-channel-override" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH /usersettingscollection(&lt;systemuserid&gt;)</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/usersettings" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Standard or Deferred release for Microsoft 365 services (separate mechanism)</strong><br><small>Tenant</small><br><small class="controls__note">Not a model-driven app setting. Unified release preferences rolling out from mid-November 2026; up to 10,000 user or group exceptions.</small></td><td data-label="Admin UI"><strong>Microsoft 365 admin center</strong><br>Settings › Org settings › Organization profile › Release preferences › Standard release or Deferred release <a href="https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
</tbody>
</table>

- **Roles.** The environment setting needs the System Administrator security role or equivalent permissions. Only admins can set a user channel override. Makers set app channels in the app designer or through solution settings.
- **Order.** URL parameter, then user override, then app channel (if not **Auto**), then environment channel (if not **Auto**), then Monthly.
- **Values differ by table.** In the Organization table, `releasechannel` takes 0 **Auto**, 1 **Monthly channel**, 3 **Semi-annual channel**. In the UserSettings table it takes 0 **None**, 1 **Semi-annual channel override**, 2 **Monthly channel override**.
- **Watching.** The environment's user list in the Power Platform admin center shows each user's **Model apps channel**, based on the environment channel and the user override but not the app channel, which is checked in the app under **Settings** > **About**. Microsoft's release-channel pages describe no audit event for a channel change.

## What to check

- Open each production environment's **Behavior** settings and note whether **Model-driven app release channel** is **Auto**, **Monthly** or **Semi-annual**.
- Open **Settings** > **About** in each business-critical app to see which channel and build users actually get.
- Review the app release channel of Dynamics 365 and custom apps in environments meant to stay on **Semi-annual**.
- Decide whether **Allow new app channel default** should stay **Yes** in each environment.
- List users with a user channel override and confirm each is still intended.
- Confirm development, test and production environments use the same channel.
- Book a monthly validation slot for environments on **Monthly**, using `&channelrelease=next` to test the next release.

## Open questions

- Does Dataverse auditing of the Organization or UserSettings table record who changed a release channel, and where would that appear?
- Will Microsoft publish a Power Platform API or PowerShell cmdlet for the environment release channel, alongside the Dataverse Web API update?
- Is there a documented API for setting an app's release channel outside the app designer and solution settings?
- Why do the Organization and UserSettings tables number the channels differently, and which values does each update accept?

<!-- verifier-findings (2026-11-28, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].governs; What it is: precedence item 4; Governance controls: Order / applicability: The environment channel governs every model-driven app on Auto, below user and URL overrides. | Found: Model-driven apps in Power Platform environments use Monthly when the app release channel is Auto regardless of the environment release channel. All model-driven apps in Power Platform environments need to set the app release channel explicitly. | Fix: Change controls[0].governs to 'Environment release channel for apps on Auto in Dynamics 365 environments'. Add this qualification to both precedence descriptions: 'In Power Platform environments, an app on Auto uses Monthly regardless of the environment setting; set the app channel explicitly to use Semi-annual.' Keep the existing qualification in Why it matters. Source: https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change#keep-semi-annual-release-channel. | Source: https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change
- [contradicted, blocker] controls[1].api; Open questions: app channel API / absence: An API for setting an app's release channel is not yet documented. | Found: Adds or updates the setting app value for the current app or the setting environment value for the current environment. ... You can also use the following Web APIs to get or update a setting value ... SaveSettingValue action | Fix: Replace controls[1].api with kind 'rest', call 'POST /api/data/v9.2/SaveSettingValue', docs 'https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue'. Add to its note: 'For the App channel solution setting, the request body sets SettingName to its setting definition unique name, Value to the channel value as a string, and AppUniqueName to the target model-driven app unique name.' Replace the app-API open question with 'Which setting definition unique name identifies App channel in this environment?' The channel-change page identifies App channel as a solution setting; the client API guide documents setting app updates and the SaveSettingValue action. HTTP POST and the v9.2 action route are documented at https://learn.microsoft.com/power-apps/developer/data-platform/webapi/use-web-api-actions. | Source: https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/get-update-setting-value-using-code
- [contradicted, blocker] controls[2].api / absence: Automation for the Allow new app channel default environment setting is not yet documented. | Found: Creates or updates app/organization level override. ... SettingName ... Setting definition unique name (Required). ... Value ... Overridden value that needs to be set (Required). | Fix: Replace controls[2].api with kind 'rest', call 'POST /api/data/v9.2/SaveSettingValue', docs 'https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue'. Add to its note: 'The request body sets SettingName to the unique name of the Allow new app channel default setting definition and Value to the override as a string; omit AppUniqueName for an environment override.' The channel-change page identifies this as a setting environment override; https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/get-update-setting-value-using-code documents updating setting environment values through SaveSettingValue. HTTP POST and the v9.2 action route are documented at https://learn.microsoft.com/power-apps/developer/data-platform/webapi/use-web-api-actions. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/webapi/reference/savesettingvalue
- [contradicted, blocker] controls[4].note / behaviour: Microsoft 365 release preferences allow up to 10,000 user or group exceptions. | Found: You can add up to 10,000 exceptions to Standard release or Deferred release. Each user in a security group and each user added individually count toward the 10,000-user limit. | Fix: Replace 'up to 10,000 user or group exceptions' with 'a 10,000-user exception limit, counting each user added individually and each user in a security group'. Source: https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options. | Source: https://learn.microsoft.com/microsoft-365/admin/manage/configure-release-options
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Risks and limits: Changes are not instant / behaviour: A user must refresh the browser tab twice after an environment-level channel change. | Found: When you change the release channel at the environment level, a user must refresh the browser tab twice to update the release channel information. | Fix: Replace the sentence with 'The change-channel guide says to refresh the browser tab twice after an environment change; the Behavior settings reference describes the switch as taking one to two browser refreshes.' Both cited sources state these differing timings: https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change and https://learn.microsoft.com/power-platform/admin/settings-behavior. | Source: https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change
- [supported, minor] controls[2].ui / admin-path: The new-app default is configured through Solutions > solution > Add existing > More > Setting > Allow new app channel default > New environment value. | Found: Select Add existing > More > Setting. ... Select the item Allow new app channel default. ... Select Add. ... Select Allow new app channel default. ... Select New environment value. ... Change the environment value to No. | Fix: Keep the path, which reaches the correct setting, and add to controls[2].note: 'After adding the setting to the solution, reopen Allow new app channel default, select New environment value and set the environment value to No to create new apps with Auto.' Source: https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change#prevent-new-app-default-to-monthly-channel. | Source: https://learn.microsoft.com/power-apps/maker/model-driven-apps/channel-change
- [contradicted, minor] What to check: Settings > About and monthly validation / consistency: What to check names app-session inspection and the next-release URL control without corresponding controls-table rows. | Found: Open Settings > About in each business-critical app ... using `&channelrelease=next` to test the next release. The controls table has environment, app, new-app default, user override and Microsoft 365 preference rows, but neither of these session controls. | Fix: Note that the What to check steps 'Open Settings > About' and 'using &channelrelease=next' have no corresponding controls-table row. No additional row is requested by this correction.
- [supported, minor] What it is: definition; Governance controls: Watching / behaviour: The Dataverse definition and effective-session Channel explanation are supported by Microsoft pages missing from sources. | Found: The Channel attribute indicates the feature set being used. This attribute can be set by environment, app, user, or URL parameter so that a suffix indicates the release name of the current session. | Fix: Add these sources together: 'What are model-driven apps in Power Apps?' at https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-driven-app-overview and 'About dialog for model-driven apps' at https://learn.microsoft.com/power-apps/user/about-dialog. | Source: https://learn.microsoft.com/power-apps/user/about-dialog
-->
