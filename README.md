# Skeleton Key, the open agentic website

![Skeleton Key Agent Web App](./preview.jpg)


Live: https://skeleton-key-agent.pages.dev/

An open agentic website for the Open Agentic Web Challenge. It turns a Medicaid or SNAP work-requirement notice into a cited decision, the right form and calendar reminders. The law is code with tests; the model only reads and explains.

- Engine: [Dream-no24/skeleton-key](https://github.com/Dream-no24/skeleton-key) (MIT, first submitted to Kiroween 2026). `engine.js` here is that engine bundled unchanged with esbuild from `engine-entry.ts`.
- New in this version (built during the challenge): the agent network `skeleton_key.hocon` (4 agents, no code), the browser runtime wiring, eight actions (`site-actions.js`; six read-only, two file-creating actions that ask the visitor first), a no-key sample walkthrough, and the bridge so other agentic sites can call the read-only actions.
- `runtime/` is the unchanged runtime from [cognizant-ai-labs/agentic-web](https://github.com/cognizant-ai-labs/agentic-web).
- Public demo uses fictional SAMPLE documents only. It never submits anything, and never stores documents. Not an official decision, not legal advice.

Build and test: `node <agentic-web>/skills/agentify-website/scripts/build_network.mjs skeleton_key.hocon --manifest agent-manifest.json --check`, then `node --test "tests/*.test.mjs"`.

## Open agentic web spec: how each interoperability check is met

MVP Profile 0.3, section 6.

| Check | Evidence |
| --- | --- |
| Publish a two-agent network and a manifest from ordinary HTTPS hosting | `skeleton_key.network.json` (4 agents) and `agent-manifest.json` on Cloudflare Pages, CORS on all public artifacts |
| Run it in a browser on the default router, and BYOK | the unchanged runtime; Otari default, bring your own key, OpenRouter or Otari connect |
| Call an internal agent and a grounded capability | front desk calls the notice reader, rules judge and paperwork clerk; they call registered site actions (`tests/sk.test.mjs`) |
| Load a named network from a second origin after approval | [Community Help Desk](https://community-helpdesk-demo.pages.dev/) shows a consent card, then runs this network in the visitor's browser |
| Second site never gets the visitor's key or changes the router | enforced by the runtime; the helpdesk uses the visitor's own key and router |
| Private context absent at the peer | no sly_data is declared by either network |
| Stop invalid, over-budget or denied calls with visible errors | the runtime shows them; declining the consent card ends the call and the agent says so |

Writes: the two file-creating actions are marked irreversible and always ask first; the bridge shares only the six read-only actions.

## Who calls it, and what they get

A legal-aid desk, benefits navigator or clinic site adds this network by URL in its front agent's tools and its origin in allowed_peers (see examples/community-helpdesk). The visitor sees a consent card that names this site. Skeleton Key's agents then run in the visitor's browser on the visitor's key, and the caller gets back a status (MEETS, EXEMPT or NEEDS_MORE) with each reason and its exact legal source, never a file. The caller then tells the person what to do next (for example, bring pay records to the desk). No partner organisation has committed yet; the Community Help Desk is a fictional demo of that handoff.

## Check it yourself in 3 minutes

See the numbered steps on the site's first screen: https://skeleton-key-agent.pages.dev/

## Three origins, two programs

The same engine is also published as two specialist agentic sites, built by `scripts/make-specialist-sites.mjs` and `scripts/make-specialist-pages.mjs`: [Skeleton Key Medicaid](https://skeleton-key-medicaid.pages.dev/) (the 80-hour rule) and [Skeleton Key SNAP](https://skeleton-key-snap-agent.pages.dev/) (the 3-countable-months time limit). The [Community Help Desk](https://community-helpdesk-demo.pages.dev/) calls both for one question, with a consent card for each: for example, 82 hours in a month answers MEETS under Medicaid and 3 of 3 countable SNAP months left, each with its legal source. Two programs, one person, three origins, no server.
