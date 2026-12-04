# Community Help Desk (demo): one agentic site calling another

Live: https://community-helpdesk-demo.pages.dev/

A fictional volunteer desk whose agent asks the Skeleton Key site's agents about a Medicaid or SNAP work-requirement question. The visitor sees a consent card naming the other site first. Skeleton Key's network then runs in the visitor's browser on the visitor's own key, and only its read-only bridge actions are reachable.

Wiring (all from the agentic-web spec): the partner network URL is listed in the front agent's `tools`, its origin in `allowed_peers`, and its label in `link_labels`. `runtime/` is the unchanged agentic-web runtime (copy it from `skeleton-key-agent/runtime`).
