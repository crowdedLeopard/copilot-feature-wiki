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
  model: "included"
  notes: "Microsoft Entra Agent ID is available for all Microsoft Entra customers. Dataverse requires a valid user licence unless a documented exception applies; an agent-user-specific Power Apps or Dynamics 365 SKU is not named. Conditional Access for agents needs Microsoft 365 E7, or Agent 365 with Entra P1 or Microsoft 365 E3."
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
  - title: "Secure agents that act as users with Conditional Access"
    url: "https://learn.microsoft.com/entra/identity/conditional-access/policy-agent-user"
    kind: "learn"
  - title: "The agent's user account in Microsoft Entra Agent ID"
    url: "https://learn.microsoft.com/entra/agent-id/agent-users"
    kind: "learn"
  - title: "User and team tables"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/user-team-entities"
    kind: "learn"
  - title: "User (SystemUser) table/entity reference (Microsoft Dataverse)"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/systemuser"
    kind: "learn"
  - title: "Retrieve the history of audited data changes"
    url: "https://learn.microsoft.com/power-apps/developer/data-platform/auditing/retrieve-audit-data"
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
      path: "Manage > Environments > environment > Settings > Users + permissions > Agents > + Add agent > agent user > Add > Manage security roles > security role"
      docs: "https://learn.microsoft.com/power-platform/admin/create-users#create-an-agent-user"
    api:
      kind: "rest"
      call: "POST /systemusers"
      docs: "https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/systemuser"
    note: "The agent user must already exist in Microsoft Entra. The API creates the Dataverse user record; systemmanagedusertype identifies Agentic User with value 3. Role assignment is a separate operation."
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
  - date: "2026-12-16"
    note: "Corrected: added the SystemUser POST /systemusers API to the agent user row, the Dataverse licence rule, Conditional Access licensing and preview status, the user deletion process, agent user identity and audit fields; extended the admin path to role selection."
  - date: "2026-12-16"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 59 statements confirmed"
  - date: "2026-12-25"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 60 statements confirmed"
  - date: "2027-01-02"
    note: "Checked against Microsoft Learn by gpt-6.1-sol: passed: all 67 statements confirmed"
version: 2
verification:
  status: "verified"
  date: "2027-01-02"
  version: 2
  model: "gpt-6.1-sol"
  engine: "copilot"
  claims: 67
  confirmed: 67
  unconfirmed: 0
  contradicted: 0
  attempts: 0
  hash: "7951dc33174476c3e8fbd8c8531d75fa"
---

## What's changing

Dataverse now has an **agent user** type: an agent's Microsoft Entra user account, added to an environment so the agent can reach Dataverse data under a security role an administrator chooses. Microsoft Learn describes agent users as users that "have agent identities in Microsoft Entra Agent ID and are added into the Dataverse environment to get data access".

It works in two steps. In Microsoft Entra, an agent user account is created and linked to an agent identity; Microsoft states that these accounts "aren't created automatically". Then, in the Power Platform admin center, an administrator adds that agent user to an environment from **Settings > Users + permissions > Agents** and picks a security role on the **Manage security roles** page. Agents built in Copilot Studio can automatically receive an Entra agent identity, but Microsoft's page says an agent user must still be created and associated with that identity before roles can be assigned in Dataverse.

The roadmap item also describes Entra agent *applications* being provisioned as Dataverse agent *application* users. Microsoft Learn's Create Entra agent users page says: "Support for creating Entra Agent Application Users from agent identities isn't available yet." The two sources disagree, so treat the application-user route as not yet available.

The roadmap item is marked Launched, with release phases General Availability and Preview, a preview date of January CY2026 and a target date of March CY2027.

## Why it matters

This gives an agent its own identity in Dataverse instead of a borrowed person's account or a shared application user. Each agent can then have its own security role. The catch is that the role decides what the agent can reach: a broad role gives it access well beyond its task, whether it acts autonomously or for a user.

If nobody acts, nothing changes. An agent gets no Dataverse access through this route until an Entra agent user exists and an administrator adds it to an environment. The work for service owners is to decide which roles agents may hold before the first request arrives, and to make sure Dataverse auditing is on in environments where agents will write data.

## Risk assessment

**Data exposure**
- The security role picked on the **Manage security roles** page sets what the agent can read and write. A broad role can give the agent access beyond its task. The control is the role choice in row 1; a custom least-privilege role is the wiki's recommendation.

**Security & identity**
- The Entra agent user is tied one-to-one to its agent identity through `identityParentId`, which cannot be changed after creation. The Create an agent user procedure does not describe an agent-specific removal UI; Microsoft separately documents the general Dataverse user deletion process at [Delete a user](https://learn.microsoft.com/power-apps/developer/data-platform/user-team-entities#delete-a-user).
- Creating agent users through Microsoft Graph needs the `AgentIdUser.ReadWrite.IdentityParentedBy` permission, which the blueprint app registration does not have by default. For delegated calls, Agent ID Administrator is the least-privileged supported role.
- Conditional Access can target agent user accounts in preview ([Secure agent users with Microsoft Entra Conditional Access](https://learn.microsoft.com/entra/identity/conditional-access/policy-agent-user)), but it requires Microsoft 365 E7, or a Microsoft Agent 365 licence paired with at least Microsoft Entra P1 or Microsoft 365 E3.

**Autonomy & actions**
- The roadmap item says agents may act autonomously or on behalf of users. An agent user account represents the agent's own user identity, not the signed-in human; Microsoft documents user-delegated access separately ([The agent's user account in Microsoft Entra Agent ID](https://learn.microsoft.com/entra/agent-id/agent-users)). Microsoft Learn does not describe how Dataverse ties an agent user's action to the human request that prompted it.

**Change & support**
- Two Microsoft sources disagree: the roadmap describes agent application users, but Learn says these aren't available yet. Expect requests from agent builders for application users that Learn says are not available yet.

## Cost and licensing

Microsoft Entra Agent ID is available for all Microsoft Entra customers, according to Microsoft Learn's Agent ID pages. It is the platform that creates agent identities and agent user accounts.

Dataverse publishes a general requirement for a valid user licence unless a listed exception applies; an agent-user-specific Power Apps or Dynamics 365 SKU is not stated. The Create users page says users added to Dataverse need a valid licence, and lists exceptions for admin users, app pass capacity, a tenant Marketing licence, non-interactive users and free Dataverse plans. Agent users are not among them. Whether an agent user needs a Power Apps or Dynamics 365 licence is not yet published.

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
- Check that Dataverse auditing is turned on (row 2) in environments where agent users will write data.

### At rollout
- Add each agent user from **Settings > Users + permissions > Agents** (row 1) in the target environment only, and assign the agreed role on the **Manage security roles** page.
- Record each agent user's owner, its sponsor in Entra, its environment and its role, so that access can be reviewed later.
- Tell agent builders that agent application users aren't available yet, so they plan around agent user accounts.

### After rollout
- Review the **Agents** list in each environment (row 1) against your record, and review the documented Dataverse user deletion process before removing retired agent users.
- Sample the Dataverse audit history for records changed by agent users to confirm that their actions can be traced.

## Governance controls

<p class="controls__lead">Where each control lives. The left column says what the setting decides and how far it reaches; the middle gives the admin centre and the exact path; the right gives the script, API or command that does the same. <em>Not yet documented</em> means Microsoft has not published a control for that surface, so there is nothing to configure yet.</p>

<table class="controls">
<thead><tr><th>Control</th><th>Admin UI</th><th>API and automation</th></tr></thead>
<tbody>
<tr><td data-label="Control"><strong>Which agent users are added to an environment, and the security role each holds</strong><br><small>Environment</small><br><small class="controls__note">The agent user must already exist in Microsoft Entra. The API creates the Dataverse user record; systemmanagedusertype identifies Agentic User with value 3. Role assignment is a separate operation.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Users + permissions › Agents › + Add agent › agent user › Add › Manage security roles › security role <a href="https://learn.microsoft.com/power-platform/admin/create-users#create-an-agent-user" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>POST /systemusers</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/systemuser" rel="noopener" class="controls__docs">Learn</a></td></tr>
<tr><td data-label="Control"><strong>Whether Dataverse auditing records changes in the environment</strong><br><small>Environment</small><br><small class="controls__note">The request body sets isauditenabled. Requires System Administrator or System Customizer. Tables and columns must also be enabled for auditing.</small></td><td data-label="Admin UI"><strong>Power Platform admin center</strong><br>Manage › Environments › environment › Settings › Audit and logs › Audit settings › Global Audit Settings › Start Auditing <a href="https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing" rel="noopener" class="controls__docs">Learn</a></td><td data-label="API and automation"><strong>REST API</strong><br><code>PATCH [Organization URI]/api/data/v9.2/organizations([Organization ID])</code> <a href="https://learn.microsoft.com/power-apps/developer/data-platform/auditing/configure" rel="noopener" class="controls__docs">Learn</a></td></tr>
</tbody>
</table>

- **Roles:** changing Dataverse audit settings needs the System Administrator or System Customizer role. Microsoft Learn's agent user procedure does not name the role needed to add an agent.
- **How the controls fit together:** the Entra agent user is the identity, and the Dataverse security role assigned when it is added sets its permissions in that environment.
- **Auditing:** auditing is set at three levels: environment, table and column. Microsoft's page says to turn on auditing at the environment level first, then for the table and the column to log data changes. User access and activity logs are sent to Microsoft Purview for production environments only. Dataverse audit records identify the user who changed data in UserId (Changed By); CallingUserId identifies the calling user when impersonation is used and is otherwise null ([Retrieve the history of audited data changes](https://learn.microsoft.com/power-apps/developer/data-platform/auditing/retrieve-audit-data)).
- **Automation:** the Dataverse SystemUser reference documents `POST /systemusers` and the writable `systemmanagedusertype` value 3 (Agentic User). That operation creates the Dataverse user record; role assignment is a separate operation. The `pac admin assign-user` reference describes Entra users and application users and does not mention agent users.

## Open questions

- When will Entra agent applications become Dataverse agent application users, as the roadmap describes? Watch the Create Entra agent users page on Microsoft Learn.
- Does an agent user need a Power Apps or Dynamics 365 licence in Dataverse, or capacity of any kind? Watch the Create users page and Message center.
- Which Power Platform role can add agent users to an environment, and will `pac admin assign-user` or the Power Platform API support them?
- How can a Dataverse audit record of an agent user's change be correlated with the human request that prompted it?

<!-- rationale
risk: Low. An agent user reaches Dataverse only after an administrator adds it to an environment and picks its security role; the exposure is whatever role is chosen.
cost: Low. Microsoft Entra Agent ID is available for all Microsoft Entra customers; Dataverse's general user licence requirement applies, but no agent-user-specific Power Apps or Dynamics 365 SKU is named, so the known cost is admin time.
impact: Low. Power Platform and identity administrators, and the teams building agents that need Dataverse data, are the ones who notice.
-->
