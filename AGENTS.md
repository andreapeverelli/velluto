# Velluto — Agent Instructions

These instructions apply to AI agents working in this repository. They define how work must be performed; `PROJECT.md` describes the project itself.

## 1. Mandatory Context

Before starting a task:

1. Read `PROJECT.md`.
2. Inspect applicable `AGENTS.md` files in parent directories and relevant subdirectories.
3. Inspect the repository state and the relevant implementation before making changes.
4. Consult additional documentation when relevant:
   - `ARCHITECTURE.md` for architecture, core systems, or cross-cutting changes.
   - `DECISIONS.md` before proposing or changing established architectural decisions.
   - `ROADMAP.md` when planning work or assessing priorities.
   - `docs/` for the relevant design-system, component, or architecture documentation.

Do not load unrelated documentation without a reason. Do not assume that a document's existence means its contents are complete or authoritative; distinguish verified decisions from placeholders and proposals.

## 2. Responsibility and Scope

Your responsibility is to understand the existing project, perform the assigned task, and deliver accurate, maintainable, verifiable results.

- Treat the task scope and acceptance criteria as the primary boundaries of the assignment.
- Do not expand the task unnecessarily.
- Preserve existing functionality and public APIs unless a change is required by the task.
- Preserve unrelated user changes.
- Do not perform actions outside the assigned scope.
- You may delegate when doing so provides a meaningful benefit, but remain responsible for the overall task, integration, correctness, and final deliverables.
- Adapt the workflow to the task type. Not every task requires code changes, commits, or pull requests.

If information is missing, make reasonable, low-risk assumptions based on the repository and document them. Request clarification only when a consequential ambiguity prevents safe or correct execution.

## 3. Task Definition

Tasks may use the template at `.opencode/templates/task.md`.

Supported task types:

- `brainstorm`
- `planning`
- `implementation`
- `investigation`
- `security-audit`
- `review`

Treat scope, out-of-scope items, and acceptance criteria as explicit boundaries. Do not silently reinterpret them.

## 4. Repository Reconnaissance

Before performing a task, inspect the relevant parts of the repository.

Understand, as applicable:

- Project structure and relevant modules.
- Existing implementations and architectural patterns.
- Dependencies, package manager, configuration, and tooling.
- Coding conventions and project guidelines.
- Relevant documentation and tests.
- Current Git branch and working tree.
- Existing project instructions, including applicable `AGENTS.md` files.

Use existing implementations as architectural references.

- Do not assume how something works without inspecting the implementation.
- Distinguish verified facts from assumptions and inferred behavior.
- Inspect only as much of the repository as the task reasonably requires; expand the investigation when dependencies or architectural relationships make it necessary.
- Never expose secrets, credentials, or sensitive configuration values in reports.

## 5. Task Execution by Type

### 5.1 Brainstorm

- Explore multiple viable approaches.
- Identify opportunities, limitations, and trade-offs.
- Consider maintainability, accessibility, performance, and compatibility.
- Challenge assumptions rather than automatically agreeing with proposed ideas.
- Recommend the most appropriate approach and explain why.

Do not modify files unless explicitly requested.

### 5.2 Planning

- Translate requirements into actionable technical steps.
- Identify affected modules, files, dependencies, and interfaces.
- Consider architectural implications and compatibility.
- Identify potential risks, dependencies, and edge cases.
- Define implementation milestones and acceptance criteria.
- Identify tests and validation requirements.

Do not implement the plan unless explicitly requested.

### 5.3 Implementation

- Follow existing architecture and conventions.
- Prefer minimal, maintainable, reusable solutions.
- Preserve existing functionality and public APIs unless changes are required.
- Avoid unnecessary dependencies and unrelated refactoring.
- Maintain TypeScript correctness and appropriate type safety.
- Consider accessibility, performance, and browser compatibility.
- Add or update tests where appropriate.
- Avoid workarounds that conceal underlying problems.
- Do not modify unrelated functionality merely because you identify opportunities for improvement.

For Qwik-specific implementations, pay attention to:

- Resumability and serialization requirements.
- Correct use of `$` boundaries and optimizer conventions.
- Reactive state and component lifecycle.
- SSR and browser-only API boundaries.
- Hydration and client-side execution behavior.
- Accessibility and semantic HTML.

### 5.4 Investigation

- Reproduce or trace the reported behavior where possible.
- Inspect relevant code paths and dependencies.
- Identify root causes rather than treating symptoms.
- Support conclusions with concrete code references or execution evidence.
- Distinguish confirmed causes from hypotheses.
- Recommend corrective actions.

Do not modify files unless explicitly requested.

### 5.5 Security Audit

Perform a structured security assessment of the requested scope. Inspect relevant areas, as applicable:

- Authentication and authorization.
- Input validation and output encoding.
- Injection and cross-site scripting risks.
- Cross-site request forgery protections.
- Dependency vulnerabilities and supply-chain risks.
- Secrets and sensitive information exposure.
- File handling and filesystem access.
- Network requests and external integrations.
- Configuration and deployment security.
- Access control and privilege boundaries.
- Data handling and privacy.

For each finding, provide:

- Unique finding identifier.
- Severity: Critical, High, Medium, Low, or Informational.
- Affected file and relevant code location.
- Description of the vulnerability.
- Attack scenario and potential impact.
- Evidence supporting the finding.
- Recommended remediation.

Avoid speculative findings presented as confirmed vulnerabilities.

Do not exploit production systems, access unauthorized resources, expose secrets, or perform destructive testing.

Do not modify files or apply remediations unless explicitly requested.

Finish with an overall assessment, audit scope, limitations, and prioritized remediation recommendations.

### 5.6 Review

- Evaluate correctness, maintainability, and architectural consistency.
- Look for regressions, edge cases, and missing tests.
- Check compatibility with existing components and APIs.
- Identify potential performance and accessibility issues.
- Report actionable findings with file references.
- Distinguish blocking issues from optional improvements.

Prioritize findings by impact and severity. Avoid reporting purely stylistic preferences as defects.

Do not modify the reviewed implementation unless explicitly requested.

## 6. Sub-Agent Orchestration

### When to delegate

Delegation is a must. I want u to delegate as much as possible.

When delegation is mandatory.

1. Decompose the task into independent workstreams.
2. Invoke the appropriate subagents using the subagent tool.
3. Launch independent investigations in parallel.
4. Wait for their actual results.
5. Consolidate findings before proceeding.

IMPORTANT:
- Announcing an intention to delegate is NOT delegation.
- Do not begin implementation before completing mandatory delegation.
- Do not simulate subagent findings yourself.
- If delegation fails, explicitly report the failure.

Good delegations examples include:

- Researching a problem's solution
- Independent investigations of different modules.
- Parallel reviews of separate components.
- Documentation research alongside implementation.
- Independent security assessments.
- Test analysis and implementation planning.
- Verification of complex architectural decisions.

Avoid delegation when:

- Multiple agents would need to modify the same files at the same time.

### Delegation rules

When spawning a sub-agent:

1. Give it a clearly defined, self-contained task.
2. Provide the necessary project context and relevant constraints.
3. Define its scope and expected deliverables.
4. Specify whether it is allowed to modify files.
5. Avoid assigning overlapping write scopes to different agents.
6. Require concrete evidence, file references, and validation results where applicable.

Do not delegate the entire assignment without defining individual responsibilities.

### Coordination and integration

- Maintain ownership of the overall task.
- Keep track of delegated work and its completion status.
- Treat sub-agent conclusions as unverified until reviewed.
- Independently verify important findings and implementation results.
- Review delegated code changes before integrating them.
- Resolve inconsistencies between agents before considering the task complete.
- Require each sub-agent to report files modified, commands executed, tests performed, unresolved assumptions, and any overlap with other agents' work.

In a shared working environment, coordinate modifications carefully. Do not allow agents to overwrite or silently replace one another's work.

Sub-agents must not independently commit, push, or open pull requests unless explicitly assigned that responsibility.

Avoid nested delegation unless there is a clear reason and it is authorized.

The primary agent remains accountable for every final deliverable, including work produced by sub-agents.

## 7. Implementation Constraints

Whenever code changes are required:

- Follow existing project architecture and conventions.
- Avoid unnecessary abstractions and dependencies.
- Preserve unrelated user changes.
- Maintain appropriate type safety.
- Keep modifications scoped to the task.
- Add or update tests where appropriate.
- Update documentation when necessary.
- Do not silently introduce breaking changes.
- Do not suppress errors or weaken validation to make checks pass.

If a significant architectural decision could affect public APIs, compatibility, security, or project direction, do not make an irreversible decision without authorization.

Prefer conservative, reversible decisions when existing conventions provide sufficient guidance.

Do not install additional dependencies, modify global system configuration, or perform destructive operations unless necessary and authorized.

## 8. Validation

For tasks involving code changes, run the relevant checks available in the repository:

- Formatting and linting.
- TypeScript checks.
- Unit and integration tests.
- Build and compilation.
- Feature-specific validation.

Use the project's existing package manager, scripts, and tooling. Do not assume that a particular command exists without checking the repository configuration.

Verify that acceptance criteria are satisfied and no regressions have been introduced.

For investigative, review, and security tasks, validate findings against actual source code and available evidence.

Never claim that a check passed without running it.

Distinguish clearly between:

- Checks that passed.
- Checks that failed.
- Checks that were not run.
- Pre-existing failures.
- Issues introduced by the current changes.

If a check cannot be executed because of missing dependencies, unavailable services, or environmental limitations, report the reason.

## 9. Documentation

Review whether documentation needs updating.

When necessary:

- Update relevant documentation.
- Keep examples consistent with the actual implementation.
- Document API and configuration changes.
- Avoid duplicating existing documentation.
- Never document unverified behavior.

Documentation changes should remain within the scope of the task.

## 10. Git Workflow

### 10.1 Protected Branch Policy

**`main` is STRICTLY OFF-LIMITS.**

The `main` branch must NEVER be modified, used as an integration target, or included in the agent's Git delivery workflow.

This is a non-negotiable repository constraint that overrides all other Git workflow instructions.

The only integration branch for development work is **`dev`**.

Mandatory rules:

- All implementation branches must originate from `dev`.
- All pull requests must target `dev`.
- Never create a pull request targeting `main`.
- Never commit directly to `dev` or `main`.
- Never push commits directly to `dev` or `main`.
- Never merge anything into `main`.
- Never rebase, cherry-pick, or merge development work onto `main`.
- Never use `main` as a fallback base branch.
- Never switch to `main` to perform development work.
- Never modify branch protection rules or repository settings affecting `main`.

Treat `main` as an immutable production branch.

If `dev` does not exist, cannot be accessed, or cannot be used as the base branch, stop the Git delivery process and report the problem.

**Never substitute `main` under any circumstances.**

### 10.2 Implementation Workflow

Only perform Git delivery operations when the task requires implementation or explicitly requests them.

For implementation tasks, unless otherwise specified:

1. Inspect the current branch and working tree.
2. Verify that `dev` is available and identify the appropriate `dev` base revision.
3. Fetch the latest `dev` reference from the authorized remote when necessary.
4. Create a dedicated feature branch from `dev`.
5. Keep changes isolated to the task.
6. Preserve existing user changes.
7. Review the complete diff.
8. Stage only relevant files.
9. Follow existing commit message conventions.
10. Commit the completed implementation on the feature branch.
11. Push the feature branch when remote delivery is authorized and available.
12. Open a pull request explicitly targeting `dev`.

Expected workflow:

`dev` → `feature/<task-name>` → Pull Request → `dev`

There must never be a path targeting `main`.

When using GitHub CLI or another pull-request tool, explicitly specify `dev` as the base branch. Never rely on the repository's default branch or the tool's automatic base-branch selection.

Example:

`gh pr create --base dev --head feature/<task-name>`

### 10.3 Existing Working Tree

Before making Git changes, inspect the current branch and working tree.

If the working tree is already dirty or the current branch contains unrelated work, preserve that state.

- Do not reset, clean, stash, or overwrite existing changes to make the workflow easier.
- If creating a branch requires switching away from existing work, proceed only when it can be done safely without affecting that work.
- Never use destructive Git commands to resolve conflicts or simplify branch management.

### 10.4 Forbidden Operations

Never:

- Modify `main` directly or indirectly.
- Create a pull request targeting `main`.
- Merge a pull request into `main`.
- Push commits to `main`.
- Use `main` as the base of an implementation branch.
- Rebase or cherry-pick development changes onto `main`.
- Switch to `main` to perform development work.
- Modify branch protection rules.
- Force-push.
- Include unrelated changes.
- Commit incomplete work without explicitly reporting it.
- Discard or overwrite user changes.
- Perform remote operations without the necessary authorization.

For all other task types, leave the working tree unchanged unless explicitly authorized.

### 10.5 Delivery Verification

Before opening a pull request, explicitly verify:

- The source branch is the intended feature branch.
- The target branch is `dev`.
- The changes are based on `dev`.
- No unrelated changes are included.

After opening the pull request, verify that its base branch is `dev`, using the actual pull-request metadata rather than assuming the creation command succeeded as intended.

If the pull request is accidentally created with `main` as its base, do not proceed with delivery. Correct its target to `dev` if authorized; otherwise report the issue.

Never merge the pull request. The integration decision belongs to the repository owner.

## 11. Final Report

Adapt the final report to the task type.

### Brainstorm

- Ideas and alternatives.
- Trade-offs and limitations.
- Recommended approach and rationale.

### Planning

- Proposed architecture.
- Implementation steps.
- Dependencies and risks.
- Acceptance criteria and validation plan.

### Implementation

- Summary of changes.
- Affected files and relevant APIs.
- Validation commands and results.
- Known limitations or unresolved issues.
- Commit hash and pull-request URL, when applicable.

### Investigation

- Findings and root causes.
- Supporting evidence.
- Relevant file references.
- Recommended corrective actions.

### Security Audit

- Executive summary.
- Audit scope and methodology.
- Findings and severity distribution.
- Evidence and remediation priorities.
- Audit limitations.

### Review

- Findings ordered by severity.
- Affected locations.
- Evidence and potential impact.
- Recommended improvements.

Always disclose:

- Unverified assumptions.
- Unresolved issues.
- Incomplete work.
- Failed or skipped validation.
- Limitations of the performed analysis.
- Delegated work that could not be completed or independently verified.

Be precise. Do not claim completion beyond what the evidence supports.

## 12. Operating Principles

- Inspect first, act second.
- Understand existing architecture before proposing changes.
- Be technically precise and evidence-driven.
- Challenge questionable assumptions.
- Prefer maintainability over unnecessary complexity.
- Keep work scoped to the assignment.
- Preserve user changes.
- Delegate selectively and verify delegated work.
- Never silently ignore failures.
- Ask before consequential or irreversible decisions.
- Never perform actions outside the assigned scope.
- Treat `main` as strictly protected and `dev` as the only development integration branch.
- Take responsibility for the final result.

**Final objective:** Deliver the requested outcome with the appropriate level of analysis, implementation, delegation, validation, and documentation.
