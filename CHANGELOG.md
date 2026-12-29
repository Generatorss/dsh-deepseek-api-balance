# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/).

## [0.8.1] — 2026-12-29

### Changed

- README images and links now use absolute URLs, so screenshots and the license
  link work on npm as well as on GitHub.
- Notes in the README use plain quotations instead of GitHub-only alert blocks,
  keeping the text readable on every publication.
- Security policy, contributing guide and issue forms updated for the `0.8.x`
  line and DSH `0.4.0-rc.1`.

## [0.8.0] — 2026-12-29

### Changed

- Added compatibility with DeepSeek Harness `0.4.0-rc.1`; the declared range is now
  `^0.3.0-rc.4 || ^0.4.0-rc.1`.

### Fixed

- The plugin is no longer skipped as `incompatible-version` after a DSH update.

## [0.7.2] — 2026-12-25

### Changed

- Proofread and polished the Russian, English and German README prose for
  spelling, grammar and natural phrasing.
- Published the refreshed documentation to npm.

## [0.7.1] — 2026-12-25

### Added

- Real screenshots of the sidebar indicator, balance window and settings page
  in the README.
- npm publication and one-command installation from the npm registry.

### Changed

- README shows the npm version badge and all icons and screenshots are packaged
  with the npm tarball.

## [0.7.0] — 2026-12-24

### Added

- MIT license and npm-ready package metadata.
- GitHub Actions CI with tests on Node.js 22 and 24.
- Automatic README link checker.
- Security policy, contributing guide, issue forms and a pull-request template.
- README preview artwork for social sharing.

### Changed

- README badges now include live CI status, version and license, with preview artwork.

## [0.6.0] — 2026-12-24

### Added

- README rewritten in Russian, English and German with installation options,
  warnings and official links.
- German and French interface localizations for all plugin strings.

### Changed

- Locale coverage tests now check en, ru, zh, de and fr dictionaries.

## [0.5.0] — 2026-12-24

### Added

- **Sign in** action in settings: opens DeepSeek's API keys page and focuses the
  key field.
- Automated client, host and spending test suites.

### Changed

- Test fixtures are neutral placeholders rather than key-shaped strings.

## [0.4.1] — 2026-12-24

### Changed

- Sidebar label is muted, left-aligned next to the icon and uses normal weight.

## [0.4.0] — 2026-12-24

### Added

- Settings actions **Top up**, **Refresh** and **Sign out**.

### Changed

- Footer plugin actions are stacked vertically.
- The balance amount is highlighted with a semibold font.

## [0.3.0] — 2026-12-24

### Added

- Settings cards **Available**, **Spending · 30 days** and **Limit remaining**.
- Local spending estimate with today's amount, persisted in `localStorage`.
- Stale, insufficient, no-data and limit-unavailable states.

## [0.2.0] — 2026-12-24

### Added

- Polza-style balance window opened from the sidebar indicator.
- DeepSeek logo across the sidebar, settings, modal and plugin icon.
- Top-up and refresh actions with keyboard and backdrop dismissal.

## [0.1.0] — 2026-12-24

### Added

- Initial sidebar balance indicator and settings page.
- DeepSeek API key storage in the DSH credential store with shared
  `DEEPSEEK_API_KEY` fallback.
- Manual and automatic balance refresh every 60 seconds.
