# Security policy

## Supported versions

The latest published version of **DeepSeek API Balance** receives security
fixes. The current line is `0.7.x`.

## Reporting a vulnerability

Please do not disclose security issues in public. Use GitHub's private
[vulnerability reporting](https://github.com/Generatorss/dsh-deepseek-api-balance/security/advisories/new).

Include the plugin version, DSH version, operating system, reproduction steps
and the possible impact. Use masked placeholders instead of live API keys or
other secrets.

If a real DeepSeek API key may have been exposed, revoke it immediately in
[DeepSeek Platform → API Keys](https://platform.deepseek.com/api_keys) and
review recent activity in [DeepSeek Platform → Usage](https://platform.deepseek.com/usage).
Revoking the key in DeepSeek matters even after the plugin removes its local
copy.

## Scope

In scope: the plugin's credential handling, the local spending ledger, the
`/api/deepseek-api-balance` routes, and its browser UI.

Out of scope: vulnerabilities in DeepSeek Harness itself, the DeepSeek API
service or the DeepSeek Platform. Report those to their respective owners.

