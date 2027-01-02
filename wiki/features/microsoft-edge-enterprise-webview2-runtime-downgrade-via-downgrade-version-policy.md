---
title: "Microsoft Edge: roll back one app's WebView2 Runtime with the DowngradeVersion policy"
slug: "microsoft-edge-enterprise-webview2-runtime-downgrade-via-downgrade-version-policy"
roadmapId: 561329
topic: "modern-work"
products: ["Microsoft Edge"]
summary: "A machine-level policy lets administrators move a named Windows app to an earlier WebView2 Runtime when a new release breaks it. Nothing changes until an administrator sets it; using it reintroduces patched vulnerabilities for that app."
status: "launched"
releasePhase: ["General Availability"]
clouds: ["Worldwide (Standard Multi-Tenant)"]
platforms: ["Web"]
targetDate: "June CY2026"
previewDate: null
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft has not published a licence or price for the DowngradeVersion policy. The downgrade page lists WebView2 Runtime and SDK versions as its prerequisites and names no licence."
audiences: ["m365-admin","service-owner","security"]
tags: ["microsoft-edge","group-policy","webview2"]
sources:
  - title: "Downgrade the WebView2 Runtime to an earlier version"
    url: "https://learn.microsoft.com/deployedge/webview2-downgrade-runtime"
    kind: "learn"
  - title: "Microsoft Edge WebView2 - Policies"
    url: "https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies"
    kind: "learn"
  - title: "Configure Microsoft Edge for Windows with policy settings"
    url: "https://learn.microsoft.com/deployedge/configure-microsoft-edge"
    kind: "learn"
  - title: "Microsoft 365 Roadmap item 561329"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=561329"
    kind: "roadmap"
videos: []
related: ["microsoft-edge-smarter-and-faster-update-application","microsoft-edge-security-update-alerts-in-the-edge-management-service"]
controls:
  - governs: "Which app uses which earlier WebView2 Runtime version on a device"
    scope: "app"
    ui:
      surface: "Group Policy Editor"
      path: "Computer Configuration > Administrative Templates > Microsoft Edge WebView2 > Configure per-application WebView2 downgrade version"
      docs: "https://learn.microsoft.com/deployedge/webview2-downgrade-runtime"
    api:
      kind: "other"
      call: "Registry key SOFTWARE\\Policies\\Microsoft\\Edge\\WebView2\\DowngradeVersion, list of REG_SZ: value name = AUMID or .exe name, value = four-part version"
      docs: "https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies"
    note: "Machine-level (HKLM) only. Requires the MSEdgeWebView2.admx template. Set to Disabled or Not Configured to revert."
confidence: "high"
created: "2026-11-30"
updated: "2026-11-30"
roadmapModified: "2026-06-10T23:00:02"
changes:
  - date: "2026-11-30"
    note: "New briefing: per-app WebView2 Runtime downgrade policy, with its Group Policy path, registry key, and where the roadmap and Learn disagree on range and version format."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 77 statements contradicted, 2 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected three statements: automatic expiry is now attributed to the downgrade page only, a non-matching version falls back to BrowserExecutableFolder or the Evergreen Runtime, and only executable names are read from Task Manager."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 1 of 73 statements contradicted, 0 unconfirmed; taken offline until corrected"
  - date: "2026-11-30"
    note: "Corrected the roadmap's expiry description: N-1 pins stay on the same version, now N-2, at the first new release and auto-update at the following one."
  - date: "2026-11-30"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 78 statements not yet confirmed"
  - date: "2026-12-04"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 74 statements not yet confirmed"
  - date: "2026-12-17"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 77 statements not yet confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed with 0 of 86 statements not yet confirmed"
version: 3
verification:
  status: "verified-with-gaps"
  date: "2027-01-02"
  version: 3
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 86
  confirmed: 86
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "75ed26db503a6f681bf020e94e54fa6d"
---

## What's changing

Administrators can now tell one Windows app to use an earlier version of the WebView2 Evergreen Runtime when a new Runtime release breaks it. WebView2 is the browser control that Windows apps such as Microsoft Teams and Outlook use to show web content with the Microsoft Edge rendering engine, and the Evergreen Runtime updates itself alongside Edge.

The control is the **Configure per-application WebView2 downgrade version** policy (`DowngradeVersion`) in `MSEdgeWebView2.admx`. Each entry maps an app, by its Application User Model ID (AUMID) or executable name such as `ms-teams.exe`, to an exact four-part Runtime version such as `151.0.2178.0`. The Edge Updater downloads that version and installs it side by side with the current Runtime, and the WebView2 Loader sends only the named app to it. Other WebView2 apps on the device keep the latest Runtime. Microsoft describes it as a last-resort recovery tool and states that it is not a version-pinning mechanism.

The roadmap record and Microsoft Learn differ on the range and expiry. The roadmap item describes N-1 or N-2, with a downgrade expiring at each new release (N-1 pins remain on the same version, now N-2, at the first new release and auto-update at the following release; N-2 pins revert to the current version). The Learn page and the policy reference support N-1 through N-4. The Learn downgrade page says the downgrade expires once four newer major versions have shipped beyond the pinned one. They also differ on the minimum version: the policy reference lists Windows 149 or later, the downgrade page lists Runtime 152.0.4191.53 or later and SDK 1.0.4191.47 or later.

The roadmap item is marked Launched, General Availability, with a target of June CY2026, for the Worldwide (Standard Multi-Tenant) cloud.

## Why it matters

Until a Runtime regression hits, this changes nothing: Microsoft states that the downgrade does not automatically affect any WebView2 app, and the administrator must configure the policy for each app. Its value is as a prepared response. A broken Runtime release can stop Teams, the new Outlook or a line-of-business app across the estate, and this policy is the documented way to restore one app quickly while Microsoft or the app owner ships a fix.

The cost of using it is a security trade. The pinned app runs a Runtime without the newer fixes, the old Runtime stays on disk, and the Office apps that share a User Data Folder (Excel, Word and PowerPoint) fail on launch unless all of them are downgraded together. Expect the decision to involve the security team as well as the app owner, and keep each pin short.

## Risk assessment

**Data exposure**
- Microsoft warns that downgrading can corrupt or lose app storage (cookies, IndexedDB, Local Storage) when formats change between versions, and that WebView2 does not implement platform-level snapshotting. User data stays in place when the app reverts.

**Security & identity**
- The pinned app runs a Runtime in which Microsoft says patched vulnerabilities are reintroduced, and older versions may breach compliance rules in regulated environments. The automatic expiry limits how long this lasts.
- The policy is machine-level (HKLM only); the page states that end users and developers cannot trigger a downgrade.

**Autonomy & actions**
- No change: the policy acts only on the apps an administrator names.

**Change & support**
- Excel, Word and PowerPoint share a User Data Folder. Microsoft states that downgrading one app in a shared folder but not the others makes all of them fail fast on launch.
- An app that relies on newer WebView2 APIs can fail or behave unpredictably on the older Runtime.
- If no installed version folder exactly matches the configured full version, the downgrade policy has no effect; the Runtime defaults to BrowserExecutableFolder or the Evergreen Runtime.

## Cost and licensing

Microsoft has not published a licence or price for the DowngradeVersion policy. The downgrade page on Microsoft Learn lists Microsoft Edge WebView2 Runtime version 152.0.4191.53 or later and WebView2 SDK version 1.0.4191.47 or later as prerequisites and names no licence.

The documented indirect costs are disk space, because an additional Runtime is installed side by side on each targeted device, and coordination time between the administrator, the app owner and the platform team.

## Scope

- **Devices:** the roadmap item states the policy applies only to enterprise-managed devices (domain-joined or MDM-enrolled). The Learn page says it is not supported on consumer or unmanaged devices, and lists Evergreen-Runtime apps on enterprise-managed Windows devices as the apps that can be targeted.
- **Out of scope:** apps not named in the policy, and apps that ship a Fixed Version Runtime.
- **Who sets it:** an IT administrator, by Group Policy (recommended) or Registry Editor with local administrator rights, at machine level only.
- **Clouds and platforms:** the roadmap lists Worldwide (Standard Multi-Tenant) and the Web platform; the Learn page describes Windows devices.
- **Timing:** the page says changes take effect within 1 hour of deployment and the app must be restarted; no machine restart is needed.

## Governance guidance

### Before rollout
- Import the current Microsoft Edge policy templates, which include `MSEdgeWebView2.admx`, into the Group Policy central store before a regression forces it.
- Record the executable name of each critical WebView2 app, such as `ms-teams.exe` and `olk.exe`, from the Name column in Task Manager's Details view.
- Agree with the security team who approves a downgrade and how long a pin may stay, given the reintroduced vulnerabilities.
- Group apps that share a User Data Folder, starting with Excel, Word and PowerPoint, so they are downgraded together.

### At rollout
- Set **Configure per-application WebView2 downgrade version** in a computer-level Group Policy Object scoped to the affected devices, with an exact four-part version from the Stable Channel release notes.
- Restart the targeted app, and run the Edge Update scheduled task if the downgrade must apply before the hourly cycle.

### After rollout
- Check for the versioned folder under `C:\Program Files (x86)\Microsoft\EdgeWebView\Application\` and the `DowngradeVersion` registry entries on a sample device.
- Use `edge://webview2-internals` to confirm which Runtime version the app is using.
- Set the policy to Disabled or Not Configured once a fix ships, and remove stale entries after an automatic expiry, as Microsoft recommends.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which app uses which earlier WebView2 Runtime version on a device</strong><br><small>App</small><br><small class="controls__note">Machine-level (HKLM) only. Requires the MSEdgeWebView2.admx template. Set to Disabled or Not Configured to revert.</small></td><td data-label="Admin UI"><strong>Group Policy Editor</strong><br>Computer Configuration › Administrative Templates › Microsoft Edge WebView2 › Configure per-application WebView2 downgrade version <a href="https://learn.microsoft.com/deployedge/webview2-downgrade-runtime" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>API</strong><br><code>Registry key SOFTWARE\Policies\Microsoft\Edge\WebView2\DowngradeVersion, list of REG_SZ: value name = AUMID or .exe name, value = four-part version</code> <a href="https://learn.microsoft.com/deployedge/microsoft-edge-webview-policies" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

The policy is machine-level: Microsoft states HKEY_CURRENT_USER is not supported and there is no user-level control. If both `DowngradeVersion` and `BrowserExecutableFolder` are set, `DowngradeVersion` takes precedence; the Edge Updater itself sets `BrowserExecutableFolder` for the targeted app to redirect it. The policy reference places the setting under **Administrative Templates/Microsoft Edge WebView2/Loader Override Settings**, while the downgrade page's steps go straight from **Microsoft Edge WebView2** to the setting; look in both places in the editor. Microsoft says to remove a downgrade with Group Policy rather than by deleting registry keys when Group Policy set it. The downgrade page documents Group Policy and Registry Editor as the ways to set it.

## Open questions

- Which range applies in practice, N-1 to N-2 as the roadmap item says or N-1 to N-4 as Microsoft Learn says, and when does a pin expire? Watch the downgrade page on Microsoft Learn.
- Does the policy accept only exact four-part versions, as the policy reference says, or major versions only, as the Version limitations table on the downgrade page says?
- Which minimum version applies: 149, as the policy reference lists, or Runtime 152.0.4191.53 and SDK 1.0.4191.47, as the downgrade page lists?
- What is the recommended route for MDM-enrolled devices that do not receive Group Policy, given that the roadmap names them and the downgrade page gives Group Policy and Registry Editor steps?

<!-- rationale
risk: Low. The policy affects no app until an administrator names it; once used, Microsoft warns that the pinned app runs a Runtime with vulnerabilities that newer versions have fixed.
cost: Low. No licence or price is published for the policy; the documented costs are admin time and the disk space of a second Runtime installed side by side on each device.
impact: Low. Administrators and the users of the one app they target notice; other WebView2 apps on the device stay on the latest Runtime.
-->

<!-- verifier-findings (2027-01-02, verified-with-gaps; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] Why it matters / behaviour: The new Outlook for Windows uses WebView2. | Found: As highlighted earlier, new Outlook is a native application, based on WebView2. | Fix: Add https://learn.microsoft.com/microsoft-365-apps/outlook/overview-new-outlook-windows to sources for the new Outlook example. | Source: https://learn.microsoft.com/microsoft-365-apps/outlook/overview-new-outlook-windows
- [supported, minor] What's changing; Risk assessment: Security & identity; Open questions / behaviour: The Learn downgrade article says the downgrade expires once four newer major versions have shipped beyond the pinned version. | Found: Once four subsequent new major versions release beyond the downgraded version, the downgrade expires and the app automatically reverts to the latest Runtime. | Fix: Replace the four-newer-major-versions sentence with: 'The Learn downgrade page says the downgrade expires when the pinned version falls outside N-1 through N-4; its example keeps version 150 valid while 154 is current and expires it when 155 releases.' Keep the separately attributed roadmap expiry description. The same article's 'Option 3: Automatic expiry' gives this example. | Source: https://learn.microsoft.com/deployedge/webview2-downgrade-runtime
- [supported, minor] Governance guidance: At rollout / behaviour: Running the Edge Update scheduled task can trigger a downgrade download before the hourly cycle. | Found: Administrators should select the machine-level update-check task, normally named MicrosoftEdgeUpdateTaskMachineUA, rather than run every matching task: | Fix: Replace the second At rollout bullet with: 'To trigger the download before the hourly cycle, run the machine-level Edge Update update-check task, normally MicrosoftEdgeUpdateTaskMachineUA, from an elevated PowerShell window using the exact task name found on that device; wait for the download and restart the targeted app. Do not run every matching task or start the Core task separately.' Cite https://learn.microsoft.com/deployedge/webview2-downgrade-runtime#triggering-a-force-update. | Source: https://learn.microsoft.com/deployedge/webview2-downgrade-runtime
-->
