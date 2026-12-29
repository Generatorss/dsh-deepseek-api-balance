# Contributing

Thank you for helping improve **DeepSeek API Balance**.

## Development

The plugin has no build step and no runtime dependencies. Node.js 22 or newer
is needed for the test suite; DSH `^0.3.0-rc.4` or `^0.4.0-rc.1` is needed
for a live manual check.

```sh
git clone https://github.com/Generatorss/dsh-deepseek-api-balance.git
cd dsh-deepseek-api-balance
npm test
node scripts/check-links.mjs
```

The client is a plain browser module loaded by DSH. UI strings live in the
`DICTIONARIES` object in `client.js` and in the `locale/*.json` metadata files.
Add every new key to all supported languages (en, ru, zh, de, fr), then run
`npm test`.

For a local manual check, install the checkout into DSH from **Plugins → Add
plugin** by absolute path, or run:

```sh
dsh plugin --profile desktop add ./dsh-deepseek-api-balance
```

## Rules

- Never commit a real API key, token, password or personal contact detail.
- Test fixtures must use clearly fake values such as `test-shared-key-12345678`.
- Keep the network contract: the API key is sent only to
  `https://api.deepseek.com/user/balance`; the browser only talks to the local
  `/api/deepseek-api-balance` routes.
- Do not add dependencies without discussing the maintenance cost first.
- Update `CHANGELOG.md` for user-visible changes.

## Pull requests

Keep changes focused. Describe what changed and how it was tested; include a
screenshot or recording for visual changes when possible. By contributing you
agree that your changes are released under the repository's MIT license.

Security issues must go through the private process in [SECURITY.md](SECURITY.md),
not through a public issue.
