<!-- jr-brand:start -->
<p align="center">
  <a href="https://jannikreinhard.com/">
    <img src="https://raw.githubusercontent.com/JayRHa/.github/main/assets/readme/brand-header.png" alt="Jannik Reinhard — I help enterprises ship secure AI agents" width="100%">
  </a>
</p>
<p align="center">
  <a href="https://jannikreinhard.com/">Website</a> ·
  <a href="https://www.linkedin.com/in/jannik-r/">LinkedIn</a> ·
  <a href="https://x.com/jannik_reinhard">X</a> ·
  <a href="https://www.youtube.com/@jannikreinhard">YouTube</a>
</p>
<!-- jr-brand:end -->

# Copilot Catalog

**Type:** Interactive collection · **Status:** Community project

## Overview

[Explore 77 resources](https://jayrha.github.io/copilot-catalog/) for Microsoft 365 Copilot, Copilot Cowork, GitHub Copilot and local development. Search by task, narrow the list by platform and share a link to a single example.

[![Copilot Catalog showing the prompt comparison, platform filters and featured tools](docs/preview.png)](https://jayrha.github.io/copilot-catalog/)

## Quickstart

| I want to | Start here | What to check |
| --- | --- | --- |
| Rewrite a prompt in place | [Try the Prompt Optimizer walkthrough](https://jayrha.github.io/copilot-prompt-optimizer/) | Compare the two drafts, then undo. Requires Chrome or Edge and your own Microsoft Foundry deployment for actual rewrites. |
| Catch up across work apps | [Microsoft 365 agent](https://jayrha.github.io/copilot-catalog/#item-microsoft-365-agent) | Identify the confirmed date and separate a later proposal. |
| Install a plugin | [Workday Brief](https://jayrha.github.io/copilot-catalog/#item-workday-cowork) | Choose the package for your host. Check tenant policy before uploading. |
| Try a bot | [Pilot Check](https://jayrha.github.io/copilot-catalog/#item-pilot-bot) | Confirm 46 out of 50 is below a 95% goal. |
| Develop a local MCP tool | [Rollout Tools](https://jayrha.github.io/copilot-catalog/#item-rollout-mcp) | Start a stdio session with synthetic assignment data. |

The catalog contains tools, packages and external reading. Some entries are different formats of the same skill collection. The [Microsoft 365 Agent Toolkit](https://github.com/JayRHa/m365-agent-toolkit) has 15 original skills, nine packages, two local bots and two local MCP servers. The catalog labels linked resources from other publishers separately.

## Run locally

```sh
git clone https://github.com/JayRHa/copilot-catalog.git
cd copilot-catalog
python3 scripts/check.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local catalog](http://127.0.0.1:8000/). Press **/** to search. Select the bookmark on a card to save it in this browser. Open a card to copy an example or a direct link. Search terms stay in the page. A shared link includes only the selected entry ID.

## How to contribute

Add an entry to [catalog.json](docs/catalog.json), following a similar example. Use a permanent ID, a verified source and one clear task. Describe required accounts, permissions, costs or transport. Use fictional examples. For a new host, explain why it should be allowed in the validator. Update the displayed inventory in the README and HTML metadata. Run the check before opening a pull request.

## Scope and license

This independent community catalog does not connect to a tenant, invoke a model or execute catalog commands. The examples in the featured panel use [existing screenshots from Prompt Optimizer](https://github.com/JayRHa/copilot-prompt-optimizer#where-to-look-in-cowork). GitHub Pages serves the files. External sites and downloads have their own permissions, licenses and data policies.

[MIT](LICENSE) · [Report a security issue](SECURITY.md)

<!-- jr-brand-footer:start -->
---

[Articles and guides](https://jannikreinhard.com/) · [Repository index](https://github.com/JayRHa/.github/blob/main/REPOSITORIES.md)
<!-- jr-brand-footer:end -->
