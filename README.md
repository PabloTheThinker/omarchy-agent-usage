# Agent Limits

See CHANGELOG.md for session history.

An [Omarchy](https://github.com/omacom/omarchy) bar panel for every AI agent on the machine. It is the stock Agents plugin, plus a limits counter that adds up.

Now and Week are each 100 points, split in equal shares across the agents that report that window. A share fills with how much of that window is used. One agent at its limit fills only its own share. The headline turns urgent when the sum reaches 90.

| Figure | What it counts |
| --- | --- |
| Now | The short window: a session, or a free-day meter. Weekly and monthly windows stay out. |
| Week | The window titled Weekly. An agent with no weekly window stays out. |

A blank cell means that agent is not part of that figure. A `0%` cell means it is part of the figure and currently unused. Cursor, which only reports a week, stays blank under Now and counts under Week. The bar ring still uses each agent's fullest window, in equal slices. A slice is urgent at 90% or more. The whole icon is urgent only when every slice is.

The OpenCode collector keeps the stock Go windows and adds a Free meter for `*-free` models. It stays empty until the account is refused for the free limit, then fills for the rest of that UTC day. The Grok collector is the packaged one, with a small sign-in refresh fix.

This plugin does not pool tokens across agents or machines. Synced aggregation stays off unless you turn it on in the widget settings.

## Install

Omarchy 4.6 or newer.

```bash
omarchy plugin add https://github.com/PabloTheThinker/omarchy-agent-limits.git --enable --yes
```

The plugin id is `pablothethinker.agent-limits`. It sits beside the stock Agents widget. Disable the stock one if you want a single icon:

```bash
omarchy plugin disable omarchy.agents
```

Open it from the bar icon, or:

```bash
omarchy-shell shell summon pablothethinker.agent-limits
```

## What you get

- One bar icon and one panel for the agents Omarchy already collects.
- Now and Week on one line, with the share of each window under `now` and `week`.
- A reset countdown on the same row.
- OpenCode's free-model day, next to Go windows when those exist.
- Per-agent sparkles prompts. The bottom Theme / Plugin / App / Game row is off.

To bring that bottom row back, set `starterShown` to `true` near the top of `Panel.qml`.

## Layout

| Path | Role |
| --- | --- |
| `Panel.qml` | Bar icon, ring, and the limits panel |
| `Main.qml` | Usage records and the refresh command |
| `Agent.qml` | One usage-record watcher |
| `collectors.py` | Shared collector plumbing from Omarchy |
| `bin/omarchy-agent-usage-opencode` | Stock OpenCode record plus the Free meter |
| `bin/omarchy-agent-usage-grok` | Grok record, with a lapsed access token refreshed from the local sign-in |
| `bin/omarchy-agent-usage-update` | Writes `~/.local/state/omarchy/agents/usage/*.json` and prefers the two collectors above |
| `docs/upstream-agents.md` | The stock Agents guide this plugin started from |

Usage records and sign-in files stay on your machine. This repo does not contain them.

## License

MIT. The Agents panel, collectors, and marks are copyright David Heinemeier Hansson / Omarchy (`omarchy.agents`). The Now / Week counter, the weekly-only Now rule, the column alignment, and the OpenCode Free meter are copyright PabloTheThinker. See `LICENSE`.
