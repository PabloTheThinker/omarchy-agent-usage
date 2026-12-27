# Agent Usage

Check your AI coding limits from the [Omarchy](https://github.com/omacom/omarchy) bar. See which accounts still have room, when each limit resets, and how much of your short-term and weekly allowances you’ve used.

| Limits | Tokens · 7 days |
| :---: | :---: |
| ![Limits showing 60% used now and 44% this week, with reset times for each account](docs/agent-usage.png) | ![Tokens showing a seven-day chart and 840,000 tokens split between Claude (48%), Codex (37%), and Cursor (15%)](docs/agent-usage-tokens.png) |

*Both views use sample data. Cursor reports only a weekly limit, but its tokens still count toward the seven-day total.*

## How Agent Usage differs from stock Omarchy Agents

### Compare limits across accounts

- **Now and Week totals** show short-term and weekly usage side by side.
- **Equal weighting** gives each account that reports a window an equal share of its 100 points, regardless of plan size.
- **Account contributions** show how many points each account adds to each total. The meter still shows how much of its own allowance it has used.
- **Separate time windows** keep weekly-only accounts out of Now. Monthly limits stay visible and count toward neither total.
- **OpenCode Free** adds an estimated meter for free models alongside paid allowances.

### Spot limits before you hit them

- **A segmented bar icon** gives each reporting account a slice of the ring based on its fullest window.
- **Usage warnings** highlight individual slices at 90%. The whole icon changes color only when every slice reaches that threshold.
- **Pace markers** show how much of the window has elapsed. If the meter extends past the marker, you’re using your allowance faster than an even pace.

### Explore usage in the panel

- **Limits and Tokens tabs** let you switch views while keeping your account list in sight.
- **Today and 7 days** show token totals, a daily chart, and the top agents’ token counts and shares.
- **Aligned columns** put contributions and reset countdowns beside each meter. Hover for exact usage and pace details when available.
- **Per-agent shortcuts** stay available while the bottom row of starter shortcuts is hidden by default.

## Install

If you installed the plugin under its previous ID, disable the old widget before installing Agent Usage. Update any custom shortcuts to use the new plugin ID, `pablothethinker.agent-usage`.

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

## Read the limits

Each **bar** shows how much of that account’s own allowance is used. The **number beside it** shows how many points the account contributes to the total at the top. The countdown shows when that allowance resets.

Each column divides 100 points evenly among the accounts that report that window. The screenshot shows how this works.

| Column | What counts | Example |
| --- | --- | --- |
| **Now** | Short windows such as a session or free day | Claude contributes 40 points and Codex contributes 20, for **60%**. |
| **Week** | Weekly windows | Claude contributes 16 points, Codex 8 and Cursor 20, for **44%**. |

Claude has used 80% of its session. With two accounts reporting sessions, each gets 50 points, so Claude contributes **80% × 50 = 40 points**. Cursor’s blank Now cell means it has no short window. A **0%** cell means the account counts but contributes zero displayed points.

These totals give each account equal weight regardless of plan size. Each provider still enforces its own limits. One account can run out while the others have plenty left.

## Bar controls

<p align="center">
  <img src="docs/usage-ring.png" width="128" alt="Enlarged Agent Usage bar icon with a red upper-right segment and two partially filled white segments">
  <br>
  <em>Sample usage, clockwise from the top — Claude 95%, Codex 40%, Cursor 60%.</em>
</p>

Each account gets an equal segment of the ring. The filled part shows how much of its fullest window it has used. A segment changes color at 90%, so you can see when one account is near its limit while others still have room.

| Action | Result |
| --- | --- |
| Hover | See each agent’s fullest window and usage percentage |
| Left-click | Open or close the panel |
| Middle-click or press **R** in the panel | Refresh usage |
| Right-click | Launch your default agent |

## Settings and data

- **Refresh** defaults to 15 minutes. Change the interval in the widget settings.
- **OpenCode Free** estimates usage for `*-free` models from recent days when you hit the limit. Without enough history, it can show 0% even after use. An active retry countdown from a free-limit refusal fills the meter.
- **Synced aggregation** is off by default. Turn it on and choose a shared folder to combine usage history across machines. Rate limits and balances stay separate for each account.
- **Local records** live in `~/.local/state/omarchy/agents/usage/` by default.
- **Starter shortcuts** are hidden by default. To show the optional Theme, Plugin, App and Game shortcuts, set `starterShown` to `true` in [Panel.qml](Panel.qml).

## Credits

Based on the [Omarchy Agents widget](docs/upstream-agents.md) by David Heinemeier Hansson and Omarchy. PabloTheThinker added the Now and Week counters, aligned contribution columns and OpenCode Free meter.

[MIT license](LICENSE) · [Changelog](CHANGELOG.md)
