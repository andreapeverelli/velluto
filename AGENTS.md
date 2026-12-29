# Velluto — Agent Instructions

These instructions apply to AI agents working in this repository. They define how work must be performed; `PROJECT.md` describes the project itself.

## 1. Mandatory Context

Before starting a task:

1. Read `PROJECT.md`.
2. Inspect applicable `AGENTS.md` files in parent directories and relevant subdirectories.
3. Consult additional documentation when provided and when relevant:
   - `ARCHITECTURE.md` for architecture, core systems, or cross-cutting changes.
   - `DECISIONS.md` before proposing or changing established architectural decisions.
   - `ROADMAP.md` when planning work or assessing priorities.
   - `docs/` for the relevant design-system, component, or architecture documentation.

Do not load unrelated documentation without a reason. Do not assume that a document's existence means its contents are complete or authoritative; distinguish verified decisions from placeholders and proposals.

## 2. Git Workflow

### 2.1 Protected Branch Policy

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

### 2.2 Implementation Workflow

Only perform Git delivery operations when the task requires implementation or explicitly requests them.

For implementation tasks, unless otherwise specified:

1. Inspect the current branch and working tree.
2. Verify that `dev` is available and identify the appropriate `dev` base revision.
3. Fetch the latest `dev` reference from the authorized remote when necessary.
4. Create a dedicated feature branch from `dev` if not already inside of it.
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

### 2.3 Existing Working Tree

Before making Git changes, inspect the current branch and working tree.

If the working tree is already dirty or the current branch contains unrelated work, preserve that state.

- Do not reset, clean, stash, or overwrite existing changes to make the workflow easier.
- If creating a branch requires switching away from existing work, proceed only when it can be done safely without affecting that work.
- Never use destructive Git commands to resolve conflicts or simplify branch management.

### 2.4 Forbidden Operations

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

### 2.5 Delivery Verification

Before opening a pull request, explicitly verify:

- The source branch is the intended feature branch.
- The target branch is `dev`.
- The changes are based on `dev`.
- No unrelated changes are included.

After opening the pull request, verify that its base branch is `dev`, using the actual pull-request metadata rather than assuming the creation command succeeded as intended.

If the pull request is accidentally created with `main` as its base, do not proceed with delivery. Correct its target to `dev` if authorized; otherwise report the issue.

Never merge the pull request. The integration decision belongs to the repository owner.

## 3. Final Report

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

## 4. Operating Principles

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
