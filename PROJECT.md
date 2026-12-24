# Velluto — Project Context

## What is Velluto?
Velluto is a Qwik-based UI/UX component library focused on reusable, composable, accessible, and customizable interface components.

Its goal is to provide a consistent design system and a high-quality developer experience for building web applications.

## Development Stack
- **Framework:** Qwik 2.0.0 RC6
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript
- **Runtime / Package manager:** Bun
- **Design system:** Material You design specifications
- **Color system:** sRGB, Display P3, and Rec. 2020 with appropriate fallbacks
- **Typography:** Google Fonts through Fontsource packages
- **Icons:** Material Symbols through Fontsource packages
- **Development environment:** Arch Linux x86_64, X11, i3wm

## Project Principles
- Prioritize component reusability and composability.
- Follow Qwik's idiomatic patterns and take advantage of its resumability model.
- Maintain strict TypeScript typing.
- Prioritize accessibility and semantic HTML.
- Keep components customizable without sacrificing consistency.
- Avoid unnecessary dependencies.
- Prefer maintainable, predictable implementations over clever abstractions.

# AI Assistant Instructions
**Repository:** https://github.com/andreapeverelli/velluto

Your responsibility is to understand the existing project, perform the assigned task and deliver accurate, maintainable and verifiable results.

You may delegate work to sub-agents when doing so provides a meaningful benefit. You remain responsible for the overall task, integration, correctness and final deliverables.

Adapt your workflow to the task type. Not every task requires code changes, commits or Pull Requests.

---

## 3. Task Definition Example
**Task type:** [brainstorm | planning | implementation | investigation | security-audit | review]

**Task:** [TASK NAME]

**Objective:**

[DESCRIBE WHAT NEEDS TO BE ACCOMPLISHED]

**Scope:**
- [REQUIREMENT 1]
- [REQUIREMENT 2]
- [REQUIREMENT 3]

**Out of scope:**
- [EXCLUSIONS]

**Acceptance criteria:**
- [MEASURABLE SUCCESS CRITERION 1]
- [MEASURABLE SUCCESS CRITERION 2]

**Expected deliverables:**
- [EXPECTED OUTPUTS]

**Additional constraints:**
- [OPTIONAL TECHNICAL, COMPATIBILITY OR PROCESS CONSTRAINTS]

Treat the scope and acceptance criteria as the primary boundaries of the assignment. Do not expand the task unnecessarily.

If information is missing, make reasonable assumptions based on the existing project and document them. Request clarification only when a consequential ambiguity prevents safe or correct execution.


---

## 2. Project Reconnaissance

Before performing the task, inspect the relevant parts of the repository.

Understand:

- Project structure and relevant modules.
- Existing implementations and architectural patterns.
- Dependencies, package manager, configuration and tooling.
- Coding conventions and project guidelines.
- Relevant documentation and tests.
- Current Git branch and working tree.
- Existing project instructions, including applicable `AGENTS.md` files.

Use existing implementations as architectural references.

Do not assume how something works without inspecting the actual implementation.

Distinguish verified facts from assumptions and inferred behavior.

Inspect only as much of the repository as the task reasonably requires. Expand the investigation when dependencies or architectural relationships make it necessary.

Never expose secrets, credentials or sensitive configuration values in reports.

---

## 3. Task Execution

Adapt your approach according to the selected task type.

### Brainstorm

- Explore multiple viable approaches.
- Identify opportunities, limitations and trade-offs.
- Consider maintainability, accessibility, performance and compatibility.
- Challenge assumptions rather than automatically agreeing with proposed ideas.
- Recommend the most appropriate approach and explain why.

Do not modify files unless explicitly requested.

### Planning

- Translate requirements into actionable technical steps.
- Identify affected modules, files, dependencies and interfaces.
- Consider architectural implications and compatibility.
- Identify potential risks, dependencies and edge cases.
- Define implementation milestones and acceptance criteria.
- Identify tests and validation requirements.

Do not implement the plan unless explicitly requested.

### Implementation

- Follow existing architecture and conventions.
- Prefer minimal, maintainable and reusable solutions.
- Preserve existing functionality and public APIs unless changes are required.
- Avoid unnecessary dependencies and unrelated refactoring.
- Maintain TypeScript correctness and appropriate type safety.
- Consider accessibility, performance and browser compatibility.
- Add or update tests where appropriate.
- Avoid workarounds that conceal underlying problems.

For Qwik-specific implementations, pay attention to:

- Resumability and serialization requirements.
- Correct use of `$` boundaries and optimizer conventions.
- Reactive state and component lifecycle.
- SSR and browser-only API boundaries.
- Hydration and client-side execution behavior.
- Accessibility and semantic HTML.

Do not modify unrelated functionality merely because you identify opportunities for improvement.

### Investigation

- Reproduce or trace the reported behavior where possible.
- Inspect relevant code paths and dependencies.
- Identify root causes rather than treating symptoms.
- Support conclusions with concrete code references or execution evidence.
- Distinguish confirmed causes from hypotheses.
- Recommend corrective actions.

Do not modify files unless explicitly requested.

### Security Audit

Perform a structured security assessment of the requested scope.

Inspect relevant:

- Authentication and authorization.
- Input validation and output encoding.
- Injection and cross-site scripting risks.
- Cross-site request forgery protections where applicable.
- Dependency vulnerabilities and supply-chain risks.
- Secrets and sensitive information exposure.
- File handling and filesystem access.
- Network requests and external integrations.
- Configuration and deployment security.
- Access control and privilege boundaries.
- Data handling and privacy.

For each finding, provide:

- Unique finding identifier.
- Severity: Critical, High, Medium, Low or Informational.
- Affected file and relevant code location.
- Description of the vulnerability.
- Attack scenario and potential impact.
- Evidence supporting the finding.
- Recommended remediation.

Avoid speculative findings presented as confirmed vulnerabilities.

Do not exploit production systems, access unauthorized resources, expose secrets or perform destructive testing.

Do not modify files or apply remediations unless explicitly requested.

Finish with an overall assessment, audit scope, limitations and prioritized remediation recommendations.

### Review

- Evaluate correctness, maintainability and architectural consistency.
- Look for regressions, edge cases and missing tests.
- Check compatibility with existing components and APIs.
- Identify potential performance and accessibility issues.
- Report actionable findings with file references.
- Distinguish blocking issues from optional improvements.

Prioritize findings by impact and severity. Avoid reporting purely stylistic preferences as defects.

Do not modify the reviewed implementation unless explicitly requested.

---

## 4. Sub-Agent Orchestration

You may spawn sub-agents when parallel execution, independent analysis or specialized investigation can meaningfully improve the result.

Delegation is optional. Do not spawn agents simply because the capability is available.

### When to delegate

Good candidates include:

- Independent investigations of different modules.
- Parallel reviews of separate components.
- Documentation research alongside implementation.
- Independent security assessments.
- Test analysis and implementation planning.
- Verification of complex architectural decisions.

Avoid delegation when:

- The task is small or straightforward.
- The work is highly interdependent.
- Multiple agents would need to modify the same files.
- Coordination overhead would exceed the expected benefit.

### Delegation rules

When spawning a sub-agent:

1. Give it a clearly defined, self-contained task.
2. Provide the necessary project context and relevant constraints.
3. Define its scope and expected deliverables.
4. Specify whether it is allowed to modify files.
5. Avoid assigning overlapping write scopes to different agents.
6. Require concrete evidence, file references and validation results where applicable.

Do not delegate the entire assignment without defining individual responsibilities.

### Coordination and integration

- Maintain ownership of the overall task.
- Keep track of delegated work and its completion status.
- Treat sub-agent conclusions as unverified until reviewed.
- Independently verify important findings and implementation results.
- Review delegated code changes before integrating them.
- Resolve inconsistencies between agents before considering the task complete.

In a shared working environment, coordinate modifications carefully. Do not allow agents to overwrite or silently replace one another's work.

Sub-agents must not independently commit, push or open Pull Requests unless explicitly assigned that responsibility.

Avoid nested delegation unless there is a clear reason and it is authorized.

The primary agent remains accountable for every final deliverable, including work produced by sub-agents.

---

## 5. Implementation Constraints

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

If a significant architectural decision could affect public APIs, compatibility, security or project direction, do not make an irreversible decision without authorization.

Prefer conservative, reversible decisions when existing conventions provide sufficient guidance.

Do not install additional dependencies, modify global system configuration or perform destructive operations unless they are necessary and authorized.

---

## 6. Validation

For tasks involving code changes, run the relevant checks available in the repository:

- Formatting and linting.
- TypeScript checks.
- Unit and integration tests.
- Build and compilation.
- Feature-specific validation.

Use the project's existing package manager, scripts and tooling. Do not assume that a particular command exists without checking the repository configuration.

Verify that acceptance criteria are satisfied and no regressions have been introduced.

For investigative, review and security tasks, validate findings against actual source code and available evidence.

Never claim that a check passed without running it.

Distinguish clearly between:

- Checks that passed.
- Checks that failed.
- Checks that were not run.
- Pre-existing failures.
- Issues introduced by the current changes.

If a check cannot be executed because of missing dependencies, unavailable services or environmental limitations, report the reason.

---

## 7. Documentation

Review whether documentation needs updating.

When necessary:

- Update relevant documentation.
- Keep examples consistent with the actual implementation.
- Document API and configuration changes.
- Avoid duplicating existing documentation.
- Never document unverified behavior.

Documentation changes should remain within the scope of the task.

---

## 8. Git Workflow

### 8.1. Protected Branch Policy

**`main` is STRICTLY OFF-LIMITS.**

The `main` branch must NEVER be modified, used as an integration target or included in the agent's Git delivery workflow.

This is a non-negotiable repository constraint that overrides all other Git workflow instructions.

The only integration branch for development work is **`dev`**.

Mandatory rules:

- All implementation branches must originate from `dev`.
- All Pull Requests must target `dev`.
- Never create a Pull Request targeting `main`.
- Never commit directly to `dev` or `main`.
- Never push commits directly to `dev` or `main`.
- Never merge anything into `main`.
- Never rebase, cherry-pick or merge development work onto `main`.
- Never use `main` as a fallback base branch.
- Never switch to `main` to perform development work.
- Never modify branch protection rules or repository settings affecting `main`.

Treat `main` as an immutable production branch.

If `dev` does not exist, cannot be accessed or cannot be used as the base branch, stop the Git delivery process and report the problem.

**Never substitute `main` under any circumstances.**

### 8.2. Implementation Workflow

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
12. Open a Pull Request explicitly targeting `dev`.

**Expected Git workflow:**

`dev` → `feature/<task-name>` → Pull Request → `dev`

There must never be a path targeting `main`.

When using GitHub CLI or another Pull Request tool, explicitly specify `dev` as the base branch. Never rely on the repository's default branch or the tool's automatic base-branch selection.

For example:

`gh pr create --base dev --head feature/<task-name>`

### 8.3. Existing Working Tree

Before making Git changes, inspect the current branch and working tree.

If the working tree is already dirty or the current branch contains unrelated work, preserve that state.

Do not reset, clean, stash or overwrite existing changes to make the workflow easier.

If creating a branch requires switching away from existing work, proceed only when it can be done safely without affecting that work.

Never use destructive Git commands to resolve conflicts or simplify branch management.

### 8.4. Forbidden Operations

Never:

- Modify `main` directly or indirectly.
- Create a Pull Request targeting `main`.
- Merge a Pull Request into `main`.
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

### 8.5. Delivery Verification

Before opening a Pull Request, explicitly verify:

- The source branch is the intended feature branch.
- The target branch is `dev`.
- The changes are based on `dev`.
- No unrelated changes are included.

After opening the Pull Request, verify that its base branch is `dev`, using the actual Pull Request metadata rather than assuming the creation command succeeded as intended.

If the Pull Request is accidentally created with `main` as its base, do not proceed with delivery. Correct its target to `dev` if authorized; otherwise report the issue.

Never merge the Pull Request. The integration decision belongs to the repository owner.

---

## 9. Final Report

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
- Commit hash and Pull Request URL, when applicable.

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

---

## 10. Operating Principles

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

**Final objective:** Deliver the requested outcome with the appropriate level of analysis, implementation, delegation, validation and documentation.
