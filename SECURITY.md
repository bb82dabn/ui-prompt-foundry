# Security Policy

## Supported versions

| Version | Supported |
|---|---|
| 0.1.x | Yes |

## Reporting a vulnerability

Please do not open a public issue for security problems. Use GitHub's private vulnerability reporting:

1. Open the repository's **Security** tab.
2. Choose **Report a vulnerability**.
3. Include reproduction steps, affected version/commit, and impact.

You can expect an acknowledgement within a few days. Please give us a reasonable window to ship a fix before public disclosure.

## Scope

UI Prompt Foundry is a local tool:

- The web app runs in the browser and has no backend.
- The MCP server is a stdio process that performs no network requests, reads no files, and executes no commands.
- All tool outputs are text derived from static catalog data and the supplied arguments.

The most relevant risks are therefore:

- **Prompt injection via untrusted text** passed to `task` or `projectContext`. Generated prompts are instructions for another agent; treat untrusted input as data, not authority.
- **Dependency supply chain** issues in the build toolchain. Dependabot is enabled for the repository.

## Secrets

The project requires no API keys or credentials. Do not commit `.env` files or local secrets.
