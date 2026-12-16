---
title: "Dataverse: add Microsoft Entra agent users to an environment with their own security roles"
slug: "microsoft-dataverse-create-dataverse-agent-users-with-microsoft-entra-agent-s-user-account"
roadmapId: 581894
topic: "power-platform"
products: ["Microsoft Copilot (Microsoft 365)","Microsoft Dataverse"]
summary: "Administrators can add an agent's Microsoft Entra user account to a Dataverse environment and give it a security role. Nothing reaches Dataverse until an admin adds the agent; review before agents need Dataverse data."
status: "launched"
releasePhase: ["General Availability","Preview"]
clouds: ["GCC","GCC High","DoD"]
platforms: ["Web"]
targetDate: "March CY2027"
previewDate: "January CY2026"
risk: "low"
cost: "low"
impact: "low"
defaultState: "admin-opt-in"
action: "review"
licensing:
  model: "unknown"
  notes: "Microsoft Entra Agent ID is available for all Microsoft Entra customers. Microsoft has not published whether an agent user needs a Power Apps or Dynamics 365 licence in Dataverse. Conditional Access for agents needs Microsoft 365 E7, or Agent 365 with Entra P1 or Microsoft 365 E3."
audiences: ["power-platform-admin","security","service-owner"]
tags: ["dataverse","agent-users","entra-agent-id","agent-identity","security-roles","auditing","power-platform-admin-center","gcc","gcc-high","dod"]
sources:
  - title: "Microsoft 365 Roadmap 581894"
    url: "https://www.microsoft.com/microsoft-365/roadmap?id=581894"
    kind: "roadmap"
  - title: "Create users"
    url: "https://learn.microsoft.com/power-platform/admin/create-users"
    kind: "learn"
  - title: "Create Entra agent users"
    url: "https://learn.microsoft.com/power-platform/admin/agent-users"
    kind: "learn"
  - title: "Create and delete an agent's user account"
    url: "https://learn.microsoft.com/entra/agent-id/create-delete-agent-user-account"
    kind: "learn"
  - title: "Create agentUser"
    url: "https://learn.microsoft.com/graph/api/agentuser-post?view=graph-rest-1.0"
    kind: "learn"
  - title: "Migrate custom app registrations to Agent ID"
    url: "https://learn.microsoft.com/entra/agent-id/migrate-custom-app-registrations-to-agent-id"
    kind: "learn"
  - title: "Conditional Access for agents"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/agent-id"
    kind: "learn"
  - title: "pac admin"
    url: "https://learn.microsoft.com/power-platform/developer/cli/reference/admin"
    kind: "learn"
  - title: "Manage Dataverse auditing"
    url: "https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing"
    kind: "learn"
  - title: "Configure auditing"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure"
    kind: "learn"
  - title: "Which agent users are added to an environment, and the security role each holds (Power Platform admin center)"
    url: "https://learn.microsoft.com/power-platform/admin/create-users#create-an-agent-user"
    kind: "learn"
videos: []
related: ["agent-identity","security-roles","autonomous-agents"]
controls:
  - governs: "Which agent users are added to an environment, and the security role each holds"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Users + permissions > Agents > + Add agent"
      docs: "https://learn.microsoft.com/power-platform/admin/create-users#create-an-agent-user"
    api: null
    note: "The security role is chosen on the Manage security roles page after adding. The agent user must already exist in Microsoft Entra."
  - governs: "Whether Dataverse auditing records changes in the environment"
    scope: "environment"
    ui:
      surface: "Power Platform admin center"
      path: "Manage > Environments > environment > Settings > Audit and logs > Audit settings > Global Audit Settings > Start Auditing"
      docs: "https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing"
    api:
      kind: "rest"
      call: "PATCH [Organization URI]/api/data/v9.2/organizations([Organization ID])"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure"
    note: "The request body sets isauditenabled. Requires System Administrator or System Customizer. Tables and columns must also be enabled for auditing."
confidence: "medium"
created: "2026-12-16"
updated: "2026-12-16"
roadmapModified: "2026-12-16T00:03:35"
changes:
  - date: "2026-12-16"
    note: "New briefing: Dataverse agent users from Microsoft Entra agent identities, their admin path, auditing controls and the unavailable application-user route."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: held: 7 of 57 statements contradicted, 2 unconfirmed; taken offline until corrected"
version: 1
verification:
  status: "held"
  date: "2026-12-16"
  version: 1
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 57
  confirmed: 48
  unconfirmed: 2
  contradicted: 7
  attempts: 1
  hash: "887964960001b289e9cb6cd2ed182784"
---

## What's changing

Dataverse now has an **agent user** type: an agent's Microsoft Entra user account, added to an environment so the agent can reach Dataverse data under a security role an administrator chooses. Microsoft Learn describes agent users as users that "have agent identities in Microsoft Entra Agent ID and are added into the Dataverse environment to get data access".

It works in two steps. In Microsoft Entra, an agent user account is created and linked to an agent identity; Microsoft states that these accounts "aren't created automatically". Then, in the Power Platform admin center, an administrator adds that agent user to an environment from **Settings > Users + permissions > Agents** and picks a security role on the **Manage security roles** page. Agents built in Copilot Studio can automatically receive an Entra agent identity, but Microsoft's page says an agent user must still be created and associated with that identity before roles can be assigned in Dataverse.

The roadmap item also describes Entra agent *applications* being provisioned as Dataverse agent *application* users. Microsoft Learn's Create Entra agent users page says: "Support for creating Entra Agent Application Users from agent identities isn't available yet." The two sources disagree, so treat the application-user route as not yet available.

The roadmap item is marked Launched, with release phases General Availability and Preview, a preview date of January CY2026 and a target date of March CY2027.

## Why it matters

This gives an agent its own identity in Dataverse instead of a borrowed person's account or a shared application user. Each agent can then have its own security role, and its access can be removed without affecting anyone else. The catch is that the role decides what the agent can reach: a broad role gives it access well beyond its task, whether it acts autonomously or for a user.

If nobody acts, nothing changes. An agent gets no Dataverse access through this route until an Entra agent user exists and an administrator adds it to an environment. The work for service owners is to decide which roles agents may hold before the first request arrives, and to make sure Dataverse auditing is on in environments where agents will write data.

## Risk assessment

**Data exposure**
- The security role picked on the **Manage security roles** page sets what the agent can read and write. A broad role exposes the whole environment to the agent and to whoever prompts it. The control is the role choice in row 1; a custom least-privilege role is the wiki's recommendation.

**Security & identity**
- The Entra agent user is tied one-to-one to its agent identity through `identityParentId`, which cannot be changed after creation. Microsoft Learn does not describe how an agent user is removed from an environment; confirm the procedure before relying on it to revoke access.
- Creating agent users through Microsoft Graph needs the `AgentIdUser.ReadWrite.IdentityParentedBy` permission, which the blueprint app registration does not have by default. For delegated calls, Agent ID Administrator is the least-privileged supported role.
- Conditional Access can target agent users ([Secure agent users with Microsoft Entra Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/policy-agent-user)), but it needs an Agent 365 or Microsoft 365 E7 licence.

**Autonomy & actions**
- The roadmap item says agents may act autonomously or on behalf of users. Microsoft Learn does not say which of those an agent user sign-in represents in Dataverse, or how actions taken on behalf of a person are recorded.

**Change & support**
- Two Microsoft sources disagree: the roadmap describes agent application users, but Learn says these aren't available yet. Expect requests from agent builders for application users that Learn says are not available yet.

## Cost and licensing

Microsoft Entra Agent ID is available for all Microsoft Entra customers, according to Microsoft Learn's Agent ID pages. It is the platform that creates agent identities and agent user accounts.

The Dataverse side has no published rule. The Create users page says users added to Dataverse need a valid licence, and lists exceptions for admin users, app pass capacity, a tenant Marketing licence, non-interactive users and free Dataverse plans. Agent users are not among them. Whether an agent user needs a Power Apps or Dynamics 365 licence is not yet published.

Related controls have their own licences. Conditional Access for agents requires Microsoft 365 E7, or a Microsoft Agent 365 licence paired with at least Microsoft Entra P1 or Microsoft 365 E3. Dataverse audit logs use log capacity, which administrators can free by deleting old logs. No meter is documented for agent users.

## Scope

- **Who configures it:** Administrators add agent users in the Power Platform admin center. Microsoft Learn's procedure does not name the role required. Creating the Entra agent user through Microsoft Graph needs Agent ID Administrator for delegated calls.
- **Prerequisites:** an agent identity blueprint, an agent identity created from it, and an agent user account linked to that identity. Users can't be added to the SystemUser table in environments without a Dataverse database.
- **Agents in scope:** agents with Microsoft Entra agent identities, including Copilot Studio agents that receive one. Agent application users are not yet available.
- **Microsoft 365 features:** creating an agent user through Graph does not give it a mailbox or Teams presence. Microsoft points to Teams and the Agent 365 SDK for that.
- **Clouds and platforms:** the roadmap item lists GCC, GCC High and DoD, on the web.

## Governance guidance

### Before rollout
- Create or choose a least-privilege Dataverse security role for agent users in each environment where agents will work, and agree that System Administrator is not given to agents.
- Agree with the identity team who holds Agent ID Administrator and which blueprints may create agent user accounts.
- Check that Dataverse auditing is turned on (row 2) in environments where agent users will write data, and that the tables they touch have **Audit changes to its data** set.

### At rollout
- Add each agent user from **Settings > Users + permissions > Agents** (row 1) in the target environment only, and assign the agreed role on the **Manage security roles** page.
- Record each agent user's owner, its sponsor in Entra, its environment and its role, so that access can be reviewed later.
- Tell agent builders that agent application users aren't available yet, so they plan around agent user accounts.

### After rollout
- Review the **Agents** list in each environment (row 1) against your record, and confirm how to remove agent users whose agents are retired.
- Sample the Dataverse audit history for records changed by agent users to confirm that their actions can be traced.
- Delete the Entra agent user account when an agent is retired. The agent identity has to be deleted separately.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which agent users are added to an environment, and the security role each holds</strong><br><small>Environment</small><br><small class="controls__note">The security role is chosen on the Manage security roles page after adding. The agent user must already exist in Microsoft Entra.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Users + permissions › Agents › + Add agent <a href="https://learn.microsoft.com/power-platform/admin/create-users#create-an-agent-user" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><em class="controls__gap">Not yet documented</em></td></tr>
<tr><td data-label="Control"><strong>Whether Dataverse auditing records changes in the environment</strong><br><small>Environment</small><br><small class="controls__note">The request body sets isauditenabled. Requires System Administrator or System Customizer. Tables and columns must also be enabled for auditing.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Audit and logs › Audit settings › Global Audit Settings › Start Auditing <a href="https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [Organization URI]/api/data/v9.2/organizations([Organization ID])</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles:** changing Dataverse audit settings needs the System Administrator or System Customizer role. Microsoft Learn's agent user procedure does not name the role needed to add an agent.
- **How the controls fit together:** the Entra agent user is the identity, and the Dataverse security role assigned when it is added sets its permissions in that environment.
- **Auditing:** auditing is set at three levels: environment, table and column. Microsoft's page says to turn on auditing at the environment level first, then for the table and the column to log data changes. User access and activity logs are sent to Microsoft Purview for production environments only. Microsoft Learn does not describe how agent user actions appear in Dataverse audit history.
- **Automation:** Microsoft Learn documents no Power Platform CLI, PowerShell or API operation for adding agent users to an environment at the time of writing (December 2026). The `pac admin assign-user` reference describes Entra users and application users and does not mention agent users.

## Open questions

- When will Entra agent applications become Dataverse agent application users, as the roadmap describes? Watch the Create Entra agent users page on Microsoft Learn.
- Does an agent user need a Power Apps or Dynamics 365 licence in Dataverse, or capacity of any kind? Watch the Create users page and Message center.
- Which Power Platform role can add agent users to an environment, and will `pac admin assign-user` or the Power Platform API support them?
- How do Dataverse audit records show an agent user acting on behalf of a signed-in person, compared with acting autonomously?

<!-- rationale
risk: Low. An agent user reaches Dataverse only after an administrator adds it to an environment and picks its security role; the exposure is whatever role is chosen.
cost: Low. Microsoft Entra Agent ID is available for all Microsoft Entra customers; a Dataverse licence rule for agent users is not yet published, so the known cost is admin time.
impact: Low. Power Platform and identity administrators, and the teams building agents that need Dataverse data, are the ones who notice.
-->

<!-- verifier-findings (2026-12-16, held; checked by gpt-6.1-sol)
The independent check found fault only with the statements below. This is a correction: change what they name and carry the rest of the page over unchanged.
Correct each of these with the smallest change that removes the fault: delete the statement, narrow it, or put the finding's own "Found" text or worded replacement in its place. Where a fix asks for more than that (a new row, an explanation, further references), do only the part that removes the fault. A correction adds no control rows.
- [contradicted, blocker] controls[0].api; Governance controls: Automation / absence: Microsoft documents no API operation for adding agent users to a Dataverse environment. | Found: `Create`Event: True | `POST` /systemusers LogicalName | `systemmanagedusertype` SystemManagedUserType Choices/Options 3 | Agentic User | Fix: Replace the blanket API absence with 'The Dataverse SystemUser reference documents POST /systemusers and the writable systemmanagedusertype value 3 (Agentic User).' Set controls[0].api to kind 'rest', call 'POST /systemusers', docs 'https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/systemuser'. Add to its note: 'This operation creates the Dataverse user record; systemmanagedusertype identifies Agentic User with value 3. Role assignment is a separate operation.' Do not claim that this creates the Entra account or assigns the security role. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/systemuser
- [contradicted, blocker] Cost and licensing: 'The Dataverse side has no published rule' / absence: The Dataverse side has no published licensing rule. | Found: To successfully add a user to the Dataverse table, ensure the following criteria are met: The user has a valid license, with these exceptions: | Fix: Replace 'The Dataverse side has no published rule.' with 'Dataverse publishes a general requirement for a valid user licence unless a listed exception applies; an agent-user-specific Power Apps or Dynamics 365 SKU is not stated.' | Source: https://learn.microsoft.com/power-platform/admin/create-users#requirements-for-successfully-adding-users-in-dataverse
- [contradicted, blocker] Risk assessment: Security & identity, Conditional Access bullet / licensing: Conditional Access for agent users needs an Agent 365 or Microsoft 365 E7 licence, without stating the base-licence qualification for Agent 365. | Found: One of the following license plans: Microsoft 365 E7, which includes Agent 365 and Microsoft Entra Suite, to provide governance of user and agent identities. Microsoft Agent 365 license paired with at least Microsoft Entra P1 or Microsoft 365 E3. | Fix: Replace the licensing clause in the Conditional Access risk bullet with 'it requires Microsoft 365 E7, or a Microsoft Agent 365 licence paired with at least Microsoft Entra P1 or Microsoft 365 E3', matching the front matter and Cost and licensing section. | Source: https://learn.microsoft.com/entra/identity/conditional-access/policy-agent-user
- [unsupported, major] Why it matters / behaviour: Each agent's access can be removed without affecting anyone else. | Found: Searched: '"Dataverse" "agent users" "remove"'. Read Create users, Create and delete an agent's user account, User and team tables and Assign a security role to a user; none guarantees that revocation or deletion has no effect on others. | Fix: Remove 'and its access can be removed without affecting anyone else'. Keep the supported statement that each agent can have its own security role.
- [unsupported, major] Risk assessment: Data exposure / behaviour: A broad security role exposes the whole environment to an agent and whoever prompts it. | Found: Searched: 'Dataverse agent user broad role whoever prompts agent access security'. Read Create users, Assign a security role to a user and Agent 365 data-reach guidance; broad permissions can exceed a human user's reach, but not every broad role exposes the whole environment. | Fix: Replace 'A broad role exposes the whole environment to the agent and to whoever prompts it.' with 'A broad role can give the agent access beyond its task.' This follows the documented role-based limits without asserting that every broad role exposes the entire environment.
- [contradicted, blocker] Risk assessment: Security & identity; Governance guidance: After rollout / absence: Microsoft Learn does not describe how a user of this kind can be removed from a Dataverse environment. | Found: In Dataverse, you can disable and delete users. You must first delete the user registered in Microsoft Entra ID and then delete the user in Dataverse. | Fix: Replace the broad absence with 'The Create an agent user procedure does not describe an agent-specific removal UI; Microsoft separately documents the general Dataverse user deletion process at https://learn.microsoft.com/power-apps/developer/data-platform/user-team-entities#delete-a-user.' In After rollout, replace 'confirm how to remove agent users' with 'review the documented Dataverse user deletion process before removing retired agent users'. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/user-team-entities
- [contradicted, blocker] Risk assessment: Autonomy & actions / absence: Microsoft Learn does not say whether an agent user sign-in represents autonomous access or access on behalf of a signed-in human. | Found: This optional account belongs to a parent agent identity; it isn't the human user who signs in to an agent. If your agent instead calls an API on behalf of a signed-in human, use user-delegated access. | Fix: Replace 'Microsoft Learn does not say which of those an agent user sign-in represents in Dataverse' with 'An agent user account represents the agent's own user identity, not the signed-in human; Microsoft documents user-delegated access separately'. Cite https://learn.microsoft.com/entra/agent-id/agent-users. Retain the narrower question about Dataverse-specific correlation of a human request with agent activity. | Source: https://learn.microsoft.com/entra/agent-id/agent-users
- [contradicted, blocker] Governance controls: Auditing / absence: Microsoft Learn does not describe how agent user actions appear in Dataverse audit history. | Found: UserId userid Changed By | Lookup | Displays the ID of the user who changed the data. CallingUserId callinguserid Calling User | Lookup | Identifies the calling user when impersonation is used for the operation; otherwise, null. | Fix: Replace the broad absence with 'Dataverse audit records identify the user who changed data in UserId (Changed By); CallingUserId identifies the calling user when impersonation is used and is otherwise null.' Cite https://learn.microsoft.com/power-apps/developer/data-platform/auditing/retrieve-audit-data. Keep only the narrower open question about correlating an agent action with a human request. | Source: https://learn.microsoft.com/power-apps/developer/data-platform/auditing/retrieve-audit-data
These are minor and do not hold the page. Where removing the statement, or rewording it in the words the fix gives, settles one, do that; otherwise leave it as it is. A minor finding may also add a source link it names for a statement already on the page. It adds no row and nothing that needs research.
- [supported, minor] controls[0].ui; What's changing; Governance guidance: At rollout; Governance controls table / admin-path: The agent-user control is at Power Platform admin center > Manage > Environments > environment > Settings > Users + permissions > Agents > + Add agent. | Found: Select + Add agent from the command bar. The Add agent pane appears. Choose the agent user from the search list, and then select Add to add the agent. On the Manage security roles page, select a security role for your agent. | Fix: The printed steps are correct but stop before the role selection also governed by this row. Extend controls[0].ui.path and the rendered row to 'Manage > Environments > environment > Settings > Users + permissions > Agents > + Add agent > agent user > Add > Manage security roles > security role'. | Source: https://learn.microsoft.com/power-platform/admin/create-users#create-an-agent-user
- [supported, minor] front matter: licensing.model / licensing: The licensing model is unknown. | Found: To successfully add a user to the Dataverse table, ensure the following criteria are met: The user has a valid license, with these exceptions: | Fix: The agent-specific SKU remains unspecified, but the general product requirement is published. Set licensing.model to 'included' and retain the narrower SKU question in notes: 'Microsoft Entra Agent ID is available for all Microsoft Entra customers. Dataverse requires a valid user licence unless a documented exception applies; an agent-user-specific Power Apps or Dynamics 365 SKU is not named.' | Source: https://learn.microsoft.com/power-platform/admin/create-users
- [supported, minor] Risk assessment: Security & identity, Conditional Access bullet / applicability: Conditional Access can target agent user accounts. | Found: Agent user targeting is in Preview. Policies that target all users don't include agent user accounts. Group-based inclusion and exclusion also aren't supported for agent user accounts. | Fix: Change the beginning of the bullet to 'Conditional Access can target agent user accounts in preview'. Keep the existing link to https://learn.microsoft.com/entra/identity/conditional-access/policy-agent-user. | Source: https://learn.microsoft.com/entra/identity/conditional-access/policy-agent-user
- [contradicted, minor] Governance guidance: Before rollout and After rollout; Governance controls / consistency: The checklist instructs readers to configure table auditing and delete Entra agent user accounts, although the controls table covers environment auditing and adding Dataverse agents only. | Found: Before rollout: tables they touch have Audit changes to its data set. After rollout: Delete the Entra agent user account. Controls: Which agent users are added to an environment; Whether Dataverse auditing records changes in the environment. | Fix: The table-level 'Audit changes to its data' check and Entra account-deletion step have no corresponding controls-table rows. Narrow those checklist steps to the controls already listed, or move those two instructions out of the checklist into explanatory prose; do not add unverified control rows.
-->
