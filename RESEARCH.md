# How the Copilot Decision Lab came together

13 December 2026 · [Try the first case](https://jayrha.github.io/copilot-catalog/lab.html) · [Browse these projects by stars](https://jayrha.github.io/copilot-catalog/#picks)

## My take

Would you open an Intune deployment ring at 96.15%? The pilot has 80 devices and 75 successes. The attractive number drops two silent devices from the denominator. The agreed target applies to the whole pilot, so the rate is 93.75%. One more success is needed.

That is the entry point I wanted for this collection. A visitor can take a position, see the arithmetic, then decide whether the skill is worth trying. The same idea works when a rewrite changes who will get an email or an agent confuses a guest link with an actual file read.

| What I looked at | What I took from it | Try it here |
| --- | --- | --- |
| [Superpowers](https://github.com/obra/superpowers) and [Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin) organize work into steps with review. | Give the reader an actual decision before showing the explanation. | [Pilot review](https://jayrha.github.io/copilot-catalog/lab.html#intune-pilot-gate) |
| [Promptfoo](https://github.com/promptfoo/promptfoo) compares prompts against test cases. [Prompt Optimizer by linshenkx](https://github.com/linshenkx/prompt-optimizer) compares rewritten prompts. | Check whether a rewrite keeps the original audience and draft status. A smoother sentence can change the task. | [Rewrite exercise](https://jayrha.github.io/copilot-catalog/lab.html#copilot-prompt-lab) · [My separate browser extension](https://jayrha.github.io/copilot-prompt-optimizer/) |
| [Awesome Copilot](https://github.com/github/awesome-copilot) makes a broad collection searchable. [Anthropic skills](https://github.com/anthropics/skills) groups instructions with supporting files. | Link each failed case directly to one skill and show its host before download. | [365 briefing](https://jayrha.github.io/copilot-catalog/#item-microsoft-365-agent) |
| [GitHub MCP](https://github.com/github/github-mcp-server) and [Softeria](https://github.com/Softeria/ms-365-mcp-server) expose read-only options. | Even a read tool can request more information than the task needs. Try choosing between two valid reads. | [MCP choice](https://jayrha.github.io/copilot-catalog/lab.html#mcp-tool-review) |

## What the numbers mean

I used GitHub repository search across 18 queries on 13 December 2026. Each query returned at most 100 results sorted by stars, descending. Excluding forks and archived repositories left 1,077 result rows and 927 distinct repositories. Of those, 626 had at least 1,000 stars and 266 had at least 10,000. The queries intentionally favor popular projects. The sample misses projects with different names, tags or lower rankings.

I checked 25 of those projects more closely and added [MarkItDown](https://github.com/microsoft/markitdown) from the [GitHub MCP Registry](https://github.com/mcp). Selection favored concrete examples, reusable workflows and Microsoft 365 relevance. Eighteen of the 26 had at least 10,000 stars. A smaller project such as PnP's Microsoft 365 CLI server can be a better fit for a tenant task than a much larger general-purpose directory.

Stars are cumulative and change over time. These counts cannot establish growth, safety, compatibility or why a project became popular. The review used public metadata and README files. I did not install the projects or audit their code. The cases, choices and scoring checks are original. Each linked project retains its own license.

## Selected projects

The project name links to the revision reviewed. Stars come from GitHub's repository API on the review date. The last column opens the corresponding catalog card.

| Project | Stars | Last push (UTC) | Design idea |
| --- | ---: | --- | --- |
| [obra/superpowers](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195) | 337,231 | 2026-12-12 | [Show the decision criteria with each answer in the lab.](https://jayrha.github.io/copilot-catalog/#item-pick-superpowers) |
| [anthropics/skills](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0) | 207,706 | 2026-12-04 | [Pair each test with one small, readable skill.](https://jayrha.github.io/copilot-catalog/#item-pick-skills) |
| [microsoft/markitdown](https://github.com/microsoft/markitdown/tree/06dd724d5ea980f03a25de87a02f5d25c68addd3) | 201,446 | 2026-12-03 | [Put the important source lines beside the answer.](https://jayrha.github.io/copilot-catalog/#item-pick-markitdown) |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps/tree/8d0e5935981dc6f65842d5c6c734ce42f6e47c75) | 147,973 | 2026-12-11 | [Give visitors a working example before asking them to install anything.](https://jayrha.github.io/copilot-catalog/#item-pick-awesome-llm-apps) |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills/tree/57d90c8b288b6d87787e6451f24af6e095ef4488) | 124,531 | 2026-12-03 | [Give each case a concrete acceptance check.](https://jayrha.github.io/copilot-catalog/#item-pick-agent-skills) |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers/tree/3fa8c2a8c324d31644b4e1143626894fe60b0089) | 99,141 | 2026-12-13 | [Let readers filter by host and distinguish references from packages.](https://jayrha.github.io/copilot-catalog/#item-pick-awesome-mcp-servers) |
| [upstash/context7](https://github.com/upstash/context7/tree/bd79dd99ee929d0dacd0265d69255c8955529b11) | 66,351 | 2026-12-12 | [Pin the reviewed revision of each GitHub project.](https://jayrha.github.io/copilot-catalog/#item-pick-context7) |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official/tree/c976f697a0dd0ea98e9836908c6954f490674239) | 49,807 | 2026-12-13 | [Name the host beside each download.](https://jayrha.github.io/copilot-catalog/#item-pick-claude-plugins-official) |
| [linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer/tree/878f6fda44dc09fa094f89329fa2d55e5c818248) | 43,619 | 2026-12-08 | [Connect a before-and-after example to a test that can catch lost constraints.](https://jayrha.github.io/copilot-catalog/#item-pick-prompt-optimizer) |
| [wshobson/agents](https://github.com/wshobson/agents/tree/36715e2bc3094d584612ec4cf91d290bfb526ac8) | 43,549 | 2026-12-12 | [Offer a focused scenario alongside each bundle.](https://jayrha.github.io/copilot-catalog/#item-pick-agents) |
| [github/awesome-copilot](https://github.com/github/awesome-copilot/tree/661f6a79af554bc8dde726805b757a35b3a6224a) | 42,092 | 2026-12-12 | [Connect a curated collection to a searchable site and a host-specific starting point.](https://jayrha.github.io/copilot-catalog/#item-guide-github-copilot-collection) |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp/tree/0b105c561e9838fb4532d98804ac7da85c4bf345) | 40,988 | 2026-12-11 | [Make each answer a real button with an accessible label and test the browser flow.](https://jayrha.github.io/copilot-catalog/#item-guide-playwright-mcp) |
| [langfuse/langfuse](https://github.com/langfuse/langfuse/tree/370bd76bf28d92c9b7140832dc3c3f97a812aa39) | 38,551 | 2026-12-13 | [Keep examples synthetic and make the human verdict explicit.](https://jayrha.github.io/copilot-catalog/#item-pick-langfuse) |
| [github/github-mcp-server](https://github.com/github/github-mcp-server/tree/4a307cb0dcac677c66d1df04b346a3745bcceefb) | 35,252 | 2026-12-11 | [Teach people to request a read tool for a count.](https://jayrha.github.io/copilot-catalog/#item-guide-github-mcp-server) |
| [PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp/tree/8f613bd6f5a602c07eb2b0049027d6a060c4cd24) | 28,977 | 2026-12-13 | [Test one narrow operation at a time.](https://jayrha.github.io/copilot-catalog/#item-pick-fastmcp) |
| [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files/tree/e19a7a10a201e7affea7ff00c1a6bfb21a2444e5) | 28,549 | 2026-12-13 | [Separate approvals, proposals and next steps in handoffs.](https://jayrha.github.io/copilot-catalog/#item-pick-planning-with-files) |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo/tree/580517fc03c2a3bd0c6f315782e07e830eb1f942) | 28,331 | 2026-12-13 | [Publish reusable prompts together with scoring criteria.](https://jayrha.github.io/copilot-catalog/#item-pick-promptfoo) |
| [EveryInc/compound-engineering-plugin](https://github.com/EveryInc/compound-engineering-plugin/tree/b1c12a3758e9b5c183b6b2f51ce3cdbef73dcbe0) | 26,453 | 2026-12-13 | [Let teams turn a missed decision into a repeatable case.](https://jayrha.github.io/copilot-catalog/#item-pick-compound-engineering-plugin) |
| [microsoft/PromptWizard](https://github.com/microsoft/PromptWizard/tree/a1d43f876ef4468b0549a3ceff8bd691b80cd667) | 4,037 | 2025-10-13 | [Keep a separate set of cases to check whether a rewrite helps.](https://jayrha.github.io/copilot-catalog/#item-pick-promptwizard) |
| [vercel/chat](https://github.com/vercel/chat/tree/fe62f56c723839482a4a06f1bca5113b0bc1b854) | 2,524 | 2026-12-13 | [Include duplicate delivery in the automation case.](https://jayrha.github.io/copilot-catalog/#item-pick-chat) |
| [Microsoft365DSC/Microsoft365DSC](https://github.com/Microsoft365DSC/Microsoft365DSC/tree/f156d932c867ec38ece4bcde24bd08820b67e122) | 2,484 | 2026-12-12 | [Separate the proposed state from the observed one.](https://jayrha.github.io/copilot-catalog/#item-pick-microsoft365dsc) |
| [Micke-K/IntuneManagement](https://github.com/Micke-K/IntuneManagement/tree/1bd21513584c7decbe574fcaca6668c3a54e0603) | 2,155 | 2026-12-03 | [Show exactly which population a rollout decision covers.](https://jayrha.github.io/copilot-catalog/#item-pick-intunemanagement) |
| [Softeria/ms-365-mcp-server](https://github.com/Softeria/ms-365-mcp-server/tree/9795e77afce438d14028bcb1ea8ee685075d8b20) | 1,215 | 2026-12-13 | [Make read access and write access separate decisions.](https://jayrha.github.io/copilot-catalog/#item-pick-ms-365-mcp-server) |
| [microsoft/Agents](https://github.com/microsoft/Agents/tree/935777e7ffd0392bbbaf88b3cbb5358e6c7e49f7) | 1,128 | 2026-12-11 | [Start in a local channel before adding tenant access.](https://jayrha.github.io/copilot-catalog/#item-guide-microsoft-365-agents-sdk) |
| [microsoft/copilot-camp](https://github.com/microsoft/copilot-camp/tree/937fd5b6af4c705597381dd24d5e8aa7693521ad) | 683 | 2026-12-12 | [Organize the practice route by the work people do.](https://jayrha.github.io/copilot-catalog/#item-pick-copilot-camp) |
| [pnp/cli-microsoft365-mcp-server](https://github.com/pnp/cli-microsoft365-mcp-server/tree/b496d4588010c9f8f91e21aa0e5a89b1e3cd983c) | 141 | 2026-12-13 | [Teach the difference between planning a change and carrying it out.](https://jayrha.github.io/copilot-catalog/#item-pick-cli-microsoft365-mcp-server) |

## Reproduce the search

Use the [GitHub repository search endpoint](https://docs.github.com/en/rest/search/search#search-repositories) with the following queries, `per_page=100`, `sort=stars` and `order=desc`. Take page one, then deduplicate by full repository name. Current results will differ.

| Query | Rows in sample |
| --- | ---: |
| `"microsoft 365" "agents" stars:>20 archived:false fork:false` | 32 |
| `"teams" "bot" stars:>80 archived:false fork:false` | 64 |
| `awesome "skills" stars:>1000 archived:false fork:false` | 43 |
| `"github copilot" stars:>1000 archived:false fork:false` | 40 |
| `"evaluation" "agents" stars:>500 archived:false fork:false` | 87 |
| `intune stars:>100 archived:false fork:false` | 70 |
| `"mcp" "documentation" stars:>1000 archived:false fork:false` | 13 |
| `"microsoft 365" mcp stars:>25 archived:false fork:false` | 15 |
| `topic:mcp-server stars:>1500 archived:false fork:false` | 100 |
| `"mcp servers" stars:>3000 archived:false fork:false` | 100 |
| `"office" "skills" stars:>100 archived:false fork:false` | 22 |
| `"copilot" "plugins" stars:>50 archived:false fork:false` | 55 |
| `"claude code" "plugins" stars:>500 archived:false fork:false` | 86 |
| `"prompt optimizer" stars:>80 archived:false fork:false` | 31 |
| `"agent skills" stars:>200 archived:false fork:false` | 100 |
| `topic:agent-skills stars:>200 archived:false fork:false` | 100 |
| `"agent tools" stars:>500 archived:false fork:false` | 19 |
| `topic:ai-agents stars:>5000 archived:false fork:false` | 100 |
