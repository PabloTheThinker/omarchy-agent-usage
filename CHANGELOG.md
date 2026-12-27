# Changelog

See the README for what the panel does. Newest entries first.

## Unreleased

### Fixed
- Monthly Codex limits such as `720h window` stay visible and count toward neither Now nor Week.
- An average of 14.5% from sessions at 0% and 29% now rounds to 15%.
- Long translated reset countdowns have room beside the contribution columns.

## [2026-12-27] — Public plugin

### Added
- Published the plugin for `omarchy plugin add`.
- Now counts each agent's short window (session or free day). Week counts the weekly window. A weekly-only agent stays out of Now.
- OpenCode Free meter in `bin/omarchy-agent-usage-opencode`.
- The usage updater and Grok collector live in `bin/` and are found from the plugin directory.

### Changed
- The bottom Make something cool row ships off (`starterShown` is false). Set it to true in `Panel.qml` to show Theme, Plugin, App, and Game.

### Accomplished
- Install: `omarchy plugin add https://github.com/PabloTheThinker/omarchy-agent-usage.git --enable --yes`
- Current plugin ID: `pablothethinker.agent-usage`
