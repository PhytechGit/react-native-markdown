# Security policy

## Supported versions

Fixes land on the latest release only. Upgrade to the newest version before reporting.

## Reporting a vulnerability

Please don't open a public issue. Report it privately through [GitHub's private vulnerability reporting](https://github.com/PhytechGit/react-native-markdown/security/advisories/new) instead.

Include the version, the platform (iOS, Android or web) and a minimal reproduction. You'll get an answer within 7 days. Once a fix is released, the advisory is published with credit to you, unless you'd rather stay anonymous.

## Scope

The package is pure JavaScript with one runtime dependency, [`marked`](https://marked.js.org), and no network access of its own. It is built to render untrusted Markdown, such as LLM output, so the most relevant reports are about content that gets past its safeguards: link schemes other than http, https, mailto, tel and sms, images loaded from outside `allowedImagePrefixes`, or input that hangs or crashes the parser. The docs site (`docs/`), the example app (`example/`) and the benchmark (`bench/`) are not published to npm, but reports about them are welcome too.
