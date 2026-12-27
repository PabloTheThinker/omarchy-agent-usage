# Agent Usage

See which AI coding account has room for your next prompt. Open the ring in your [Omarchy](https://github.com/omacom/omarchy) bar to check session limits, weekly usage, and reset times.

[Install](#install) · [Read the limits](#read-the-limits) · [Tokens](#tokens) · [Bar controls](#bar-controls) · [Compare with stock Agents](#how-agent-usage-differs-from-stock-omarchy-agents)

<p align="center">
  <a href="docs/agent-usage.png"><img src="docs/agent-usage.png" width="640" alt="Limits tab. Claude has used its full session and resets in 1 hour 35 minutes. Codex has used 20% of its session. Overall usage is 60% now and 44% this week."></a>
</p>

**Claude has hit its session limit. Codex still has 80% left.** The 60% at the top is the average used across both sessions. All screenshots use sample data. Select an image to see it full size.

## Read the limits

The **meter** shows how much of an account’s own allowance it has used. The **number beside it** shows how many points it adds to the total. The **countdown** tells you when that allowance resets.

| Account | Session used | Weekly used |
| --- | ---: | ---: |
| Claude | **100%** | 48% |
| Codex | 20% | 24% |
| Cursor | — | 60% |
| **Average used** | **60% Now** | **44% Week** |

- **Now** splits 100 points between the two accounts reporting short windows. Claude fills all 50 of its points. Codex uses 20% of its 50 points, adding 10.
- **Week** includes all three accounts. Claude contributes 16 points, Codex 8, and Cursor 20.
- **A blank cell** means the window doesn’t count toward that total. **0%** means it counts and contributes zero displayed points.

Hover over a meter for the exact percentage. The small tick marks how much of the window has elapsed. If the fill passes the tick, you’re using the allowance faster than an even pace.

## Install

On **Omarchy 4.6 or newer**, run

```bash
omarchy plugin add https://github.com/PabloTheThinker/omarchy-agent-usage.git --enable --yes
```

Click the new bar icon to open Agent Usage. If you need to add an account, click **+**. You can also open the panel from a terminal or keybinding.

```bash
omarchy-shell shell summon pablothethinker.agent-usage
```

Agent Usage can run alongside the stock Agents widget. To keep just the Agent Usage icon, disable the stock widget.

```bash
omarchy plugin disable omarchy.agents
```

If you installed an earlier version under a different ID, disable the old widget and update any shortcuts to use `pablothethinker.agent-usage`.

## Support for new agents

**Agent Usage automatically discovers new agents when Omarchy provides a compatible usage collector.** Once the collector reports data, the panel picks it up on refresh. You don’t need to edit the plugin or add the agent to a list.

- **Now and Week** recalculate automatically. Each account gets an equal share of the windows it reports.
- **The bar ring** adds a segment for each account that reports a limit.
- **Token history and reset countdowns** appear when the collector supplies those details.

To check for a newly added agent right away, open the panel and press **R**.

## Tokens

Choose **Today** or **7 days** to see token counts and each agent’s share. In this example Claude accounts for 48% of the 840,000 tokens used over seven days. The limits stay visible below the chart.

<p align="center">
  <a href="docs/agent-usage-tokens.png"><img src="docs/agent-usage-tokens.png" width="560" alt="Seven-day token chart showing Claude at 403,000 tokens, Codex at 311,000 and Cursor at 126,000."></a>
</p>

## Bar controls

<p align="center">
  <a href="docs/usage-ring.png"><img src="docs/usage-ring.png" width="136" alt="Enlarged usage ring with one full pink segment and two partially filled white segments."></a>
</p>

Each segment tracks an account’s fullest window. Clockwise from the top, the ring shows **Claude at 100%**, **Codex at 24%**, and **Cursor at 60%**. Codex’s weekly usage is slightly higher than its session usage, so the ring shows its weekly figure.

| Action | Result |
| --- | --- |
| Hover | See each agent’s fullest window and usage percentage |
| Left-click | Open or close the panel |
| Middle-click or press **R** in the panel | Refresh usage |
| Right-click | Launch your default agent |

## How Agent Usage differs from stock Omarchy Agents

- **Now and Week** give each reporting account equal weight, regardless of plan size. Each provider still enforces its own limits.
- **Contribution columns** show how each account affects the totals. Weekly-only accounts stay out of Now. Monthly limits remain visible and count toward neither total.
- **A segmented ring** highlights an account at 90% usage. The whole icon changes color when every reporting account reaches that threshold.
- **Pace markers and reset times** help you judge whether your allowance will last.
- **The Tokens tab** adds a daily chart and a per-agent breakdown for today or the last seven days.
- **OpenCode Free** adds an estimated free-model meter alongside paid allowances.
- **Per-agent shortcuts** remain available with the bottom starter row hidden by default.

## Settings and data

- **Refresh** defaults to 15 minutes. Change the interval in the widget settings.
- **OpenCode Free** estimates usage for `*-free` models from recent days when you hit the limit. Without enough history, it can show 0% even after use. An active retry countdown from a free-limit refusal fills the meter.
- **Synced aggregation** is off by default. Turn it on and choose a shared folder to combine usage history across machines. Rate limits and balances stay separate for each account.
- **Local records** live in `~/.local/state/omarchy/agents/usage/` by default.
- **Starter shortcuts** are hidden by default. To show the optional Theme, Plugin, App and Game shortcuts, set `starterShown` to `true` in [Panel.qml](Panel.qml).

## Credits

Based on the [Omarchy Agents widget](docs/upstream-agents.md) by David Heinemeier Hansson and Omarchy. PabloTheThinker added the Now and Week counters, aligned contribution columns and OpenCode Free meter.

[MIT license](LICENSE) · [Changelog](CHANGELOG.md)
