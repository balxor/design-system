---
id: FND-006
title: Motion
version: 1.4.4
status: approved
owner: Design Lead (core)
last_reviewed: 2026-12-20
depends_on: [QA-004@2.1.4, FND-001@1.5.1, QA-001@1.6.1]
related: [PAT-004, QA-003]
---

# Motion

## Styles

| Style | Use |
|---|---|
| Productive | Default for task work: state changes, hover, expansion and system messages. Short and subtle. |
| Expressive | Only for the moments in the table below, in products whose design brief sets motion level 2 or higher ([QA-004]). |

| Expressive moment | Motion |
|---|---|
| A multi-step task or a long process completes | A confirmation mark draws in, with `easing-entrance` expressive and `duration-slow-01`. |
| An overview page loads its summary for the first time in a session | Key figures fade in once, with `duration-moderate-02`. They do not count up. |
| A primary dialog opens | The dialog enters with `easing-entrance` expressive and `duration-moderate-02`. |
| The first item is added to an empty view ([PAT-004]) | The new item enters with `duration-moderate-02`. |

A screen shows at most one expressive moment at a time, and none while the user is typing or editing data ([QA-003] [DQ-18]).

## Easing tokens

| Token | Productive | Expressive | Use |
|---|---|---|---|
| `easing-standard` | cubic-bezier(0.2, 0, 0.38, 0.9) | cubic-bezier(0.4, 0.14, 0.3, 1) | Element stays visible from start to end, such as an expanding tile or sorting rows. |
| `easing-entrance` | cubic-bezier(0, 0, 0.38, 0.9) | cubic-bezier(0, 0, 0.3, 1) | Element enters the view. |
| `easing-exit` | cubic-bezier(0.2, 0, 1, 0.9) | cubic-bezier(0.4, 0.14, 1, 1) | Element leaves the view permanently, such as a closing dialog or toast. |

In code, each token has a productive and an expressive variant, for example `easing-standard-productive`.

## Duration tokens

| Token | Value | Use |
|---|---|---|
| `duration-fast-01` | 70ms | Micro-interactions such as a button or toggle |
| `duration-fast-02` | 110ms | Micro-interactions such as a fade |
| `duration-moderate-01` | 150ms | Small expansion, short movement |
| `duration-moderate-02` | 240ms | Expansion, system messages, toasts |
| `duration-slow-01` | 400ms | Large expansion, important notifications |
| `duration-slow-02` | 700ms | Background dimming |

## Rules

- Components use easing and duration tokens only.
- Motion responds to the `prefers-reduced-motion` setting: when it is set, movement and scaling are removed and only opacity changes remain, with `duration-fast-01` or none ([QA-001]).
- Motion never carries information that is not also available without it.
- No animation loops without end, except progress and loading indicators.
- Any movement that lasts longer than five seconds has a pause control.
- The amount of motion on a screen follows the motion level in the product's design brief ([QA-004]).

<!-- link targets: written by scripts/doctrace.py links -->

[DQ-18]: ../04-quality/QA-003-design-quality-rules.md#dq-18
[PAT-004]: ../09-patterns/PAT-004-wait-and-onboarding-patterns.md
[QA-001]: ../04-quality/QA-001-accessibility-standard.md
[QA-003]: ../04-quality/QA-003-design-quality-rules.md
[QA-004]: ../04-quality/QA-004-design-brief-and-delivery-gate.md
