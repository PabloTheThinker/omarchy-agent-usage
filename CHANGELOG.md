# Changelog

See the README for what the panel does. Newest entries first.

## [2026-12-27] — Public plugin

### Added
- Published as `pablothethinker.agent-limits` for `omarchy plugin add`.
- Now counts each agent's short window (session or free day). Week counts the weekly window. A weekly-only agent stays out of Now.
- OpenCode Free meter in `bin/omarchy-agent-usage-opencode`.
- The usage updater and Grok collector live in `bin/` and are found from the plugin directory.

### Changed
- The bottom Make something cool row ships off (`starterShown` is false). Set it to true in `Panel.qml` to show Theme, Plugin, App, and Game.

### Accomplished
- Install: `omarchy plugin add https://github.com/PabloTheThinker/omarchy-agent-limits.git --enable --yes`
- Plugin id: `pablothethinker.agent-limits`
