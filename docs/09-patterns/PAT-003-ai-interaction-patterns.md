---
id: PAT-003
title: AI interaction patterns
version: 1.5.0
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [CON-002@1.5.1, DOC-004@1.4.1, QA-001@1.8.0, QA-003@2.3.0]
related: [CMP-026, FND-002, GOV-003, PAT-001, PAT-002, PAT-004, PAT-005, QA-002, QA-004]
---

# AI interaction patterns

## Scope

These patterns apply to every DTrust feature where a generative model or an automated agent produces content, answers questions, recommends actions or performs tasks. The visual treatment of AI features uses the AI tokens listed in [FND-002] and the AI label component. This document governs behavior.

## Principles

| Principle | Meaning in the interface |
|---|---|
| User confidence | The user can see where AI is available, what it did, which sources it used and how to check the result. |
| Context | The feature uses what the system knows about the user's current task, permissions and recent actions. It does not ask for information the system already has. |
| Proactivity | The feature can propose the next step at the right moment. It offers one clear proposal the user can review, not a list of options. |
| User control | The user decides. AI output is a proposal until the user accepts it, except for actions the user has explicitly delegated. |

## Experience types

| Type | Description | Required behavior |
|---|---|---|
| Content generation | Drafting or summarizing text from data. | The output is editable. Summaries link to the records or documents they summarize. |
| Natural language input | Search, questions and commands in the user's own words, including requests typed in the command palette ([PAT-005]). | When the request is unclear, the feature asks a clarifying question or suggests a complete request. It never ends with no answer and no next step. |
| Recommendations | A proposed action based on data. | States the reason for the recommendation and the data it used. |
| Assisted workflows | An agent plans and performs several steps. | Shows the intent preview before it starts, then the current step, what it has done and how to stop it (Agents). |

## Rules

1. Every AI-generated element carries the AI label, so the user can tell it apart from content written by people or taken from records.
2. Answers that state facts, policies or figures cite their sources. The source is named in the sentence where it is used, and the full links are listed below the answer.
3. When the information is incomplete or uncertain, the answer says so in plain words, with a confidence label where the feature has one (Transparency), and offers a next step, such as a person to contact or a page to check.
4. Actions that create, change or delete data, send messages or spend money require the user's confirmation before they run, unless the user has delegated them through an agent's autonomy level (Agents). The confirmation shows exactly what will change.
5. Navigation actions keep the user in context when possible, for example by opening a drawer instead of leaving the page ([PAT-001]).
6. Response length matches the task: a direct answer first, details on request.
7. The feature does not invent records, numbers or names ([QA-003] [DQ-01]). When it cannot find data, it says so.
8. Wording follows [DOC-004]. The feature does not present itself as a person and does not express feelings.
9. AI features meet [QA-001], including keyboard access and announcement of streaming or updated responses to assistive technology.

## Memory and personalization

A feature that remembers information between sessions tells the user what it remembers and lets the user view and delete it. Personalization uses only data the user's role is permitted to see.

## Transparency

1. Every response, summary and recommendation produced by AI shows the AI notice below the output, visible without expanding: "AI-generated content can be wrong. Check it before you use it." Every product uses these words. It passes them to the AI label ([CMP-026]).
2. Each entry point to an AI feature states what the feature can do and which data it uses, in the placeholder text, a tooltip or a first-use panel ([PAT-004]).
3. While a model or an agent works, the status text names the step, such as "Searching contracts" or "Comparing 4 documents". Text that describes the system as a person, such as "Thinking", is not used. The indicator follows [PAT-004].
4. When an AI feature is unavailable, the message states the reason, such as missing permission, a service outage or an unsupported file type, and what the user can do.
5. An AI error message names what failed, states why, if known, and offers two ways forward, such as retry and continue without AI.
6. AI output is shown as a proposal. No badge, color or wording presents it as checked or final. Before the user applies output that changes records, the interface shows the change for review (rule 4 under Rules).

### Confidence labels

When the model or the retrieval step provides a measure of how well an answer is supported, the interface shows it in words, not as a bare percentage:

| Label | Meaning shown to the user |
|---|---|
| Well supported | Every key claim is linked to a source. |
| Partly supported | Some claims have no source. The unsupported claims are marked. |
| Not supported | No source was found. The answer asks the user to check it before use, and actions based on it require review. |

The label states what it is based on, for example "Based on 3 of 3 claims linked to sources". A feature that has no such measure shows no confidence label. Evaluations check that the labels match the grounding results ([QA-002]).

## Agents

An agent is an AI feature that runs actions for the user.

1. The interface tells the user when an agent is turned on and states its triggers, the data and systems it can access and the actions it may run.
2. Agents use one naming scheme and one visual identifier across DTrust products, built from the AI tokens ([FND-002]) and the AI label. An agent is never presented as a person or a team member: no human name, no human avatar and no hiring language.
3. Each agent runs at one of the autonomy levels below. The user chooses the level in the agent's panel, within the highest level an administrator allows for the user's role. The panel always shows the current level.
4. Before an agent runs a plan of several steps, it shows an intent preview: the steps in order, the records and systems each step reads or changes, and which steps will ask for approval. The user can start, edit or cancel the plan.
5. The user approves or rejects each action that the autonomy level does not delegate. Every action, approved or delegated, is recorded in the activity record with the agent as the actor, and the user can reverse it where possible.
6. The user can pass a task to a person, such as the record owner or a support team, from the agent's panel. The person receives what the agent has done so far.

### Autonomy levels

| Level | The agent may | The agent asks before |
|---|---|---|
| Suggest | Read data and propose actions | Every action |
| Ask before changes | Read data and run actions that change nothing, such as drafting or searching | Every action that creates, changes, deletes or sends |
| Act and report | Run permitted actions and report each one in the activity record | Actions that delete data, send messages outside the organization or spend money |

New agents start at Suggest.

## Risk categories

Design reviews ([QA-004]) and user feedback use these categories for problems with AI output.

| Category | Description | Design response |
|---|---|---|
| Incorrect | The output is wrong, invented or contradicts its source. | Sources named, the AI notice, a review step before applying output. |
| Incomplete | The output leaves out information the task needs or stops before the task is done. | The output states when it is partial and what is missing. |
| Biased | The output reflects unfair assumptions about a person or group. | Testing with varied users and data; a report category. |
| Unsafe or inappropriate | The output is offensive or could cause harm. | A report category; guardrails owned by the team that owns the feature. |
| Not transparent | The user cannot tell that AI was used, what it used or what its limits are. | The AI label, the AI notice, sources and the scope at entry points. |
| Overreliance | The user acts on the output without checking it. | Output shown as a proposal, uncertainty stated, a review step before changes. |

## Feedback on AI output

1. Feedback controls appear next to each AI output.
2. A problem report offers these choices: incorrect information, incomplete answer, missing or wrong sources, biased content, unsafe or inappropriate content, other.
3. The report form states which data is sent with it, for example "Your request and the response are included."
4. Tooltips on feedback controls describe the action in neutral words, such as "Report a problem with this response".
5. Reports go to the team that owns the feature and are triaged under [GOV-003].
6. Output quality is measured with evaluations ([QA-002]), and recurring report categories are added to the evaluation prompt set.

## Handoff between products

A handoff moves a task from one DTrust product or experience to another, for example from an assistant panel to the application that holds the record.

1. The action label names the destination: "Open in Contracts", "Continue in Reports".
2. The destination opens with the context the user built: the record, filters, draft content and the conversation that led there.
3. The source records the handoff with a short system message in the past tense, for example "Draft opened in Contracts". The destination shows where the user came from and how to go back.
4. A handoff does not discard unsaved work. When it would, the unsaved changes rules in [PAT-002] apply.

<!-- link targets: written by scripts/doctrace.py links -->

[CMP-026]: ../10-components/CMP-026-ai-label.md
[DOC-004]: ../07-documentation/DOC-004-writing-standard.md
[DQ-01]: ../04-quality/QA-003-design-quality-rules.md#dq-01
[FND-002]: ../03-foundations/FND-002-color-tokens.md
[GOV-003]: ../01-governance/GOV-003-support-and-intake.md
[PAT-001]: PAT-001-page-templates.md
[PAT-002]: PAT-002-save-and-collection-patterns.md
[PAT-004]: PAT-004-wait-and-onboarding-patterns.md
[PAT-005]: PAT-005-command-palette-and-keyboard-shortcuts.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-002]: ../04-quality/QA-002-testing-strategy.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
