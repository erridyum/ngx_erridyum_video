# Security policy

This repository publishes the ngx-erridyum-video packages on npm. Security reports are welcome and should be sent privately so users are not exposed before a fix is available.

## Supported versions

Security fixes are provided for the latest `1.x` release of each package:

| Package                        | Supported |
| ------------------------------ | --------- |
| `@erridyum/ngx-video-core`     | `1.x`     |
| `@erridyum/ngx-video-controls` | `1.x`     |
| `@erridyum/ngx-video-timeline` | `1.x`     |
| `@erridyum/ngx-video-extras`   | `1.x`     |
| `@erridyum/ngx-video-sources`  | `1.x`     |
| `@erridyum/ngx-video-capture`  | `1.x`     |

## Reporting a vulnerability

**Do not open a public issue or pull request for a security vulnerability.**

Use [GitHub private vulnerability reporting](https://github.com/erridyum/ngx_erridyum_video/security/advisories/new). If the button is not available, open the repository's **Security** tab and choose **Report a vulnerability**.

Please include:

- the affected package(s) and version(s);
- the Angular, browser, and operating system versions;
- a description of the vulnerability and its impact;
- a minimal reproduction or proof of concept;
- any suggested fix or mitigation, if you have one.

Please do not include access tokens, credentials, or production data in the report.

## Scope

The security policy covers the source code and published npm packages of the six packages listed above, including their Angular integrations and SSR behavior.

Issues that only affect the content of the static demo site can be reported as regular bugs. Vulnerabilities in third-party dependencies or players (Angular, `hls.js`, `dashjs`, and others) should be reported to their maintainers.

## Disclosure

We will review the report privately and coordinate the fix and disclosure timeline with you. Please allow reasonable time for a fix before publishing details publicly.
