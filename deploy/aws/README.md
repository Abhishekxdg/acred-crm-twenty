# ACRED CRM on AWS

This repository holds the code that runs at https://crm.2090.tech: Twenty 2.75.3 with Forkbase 1.0.2 (Chronos 0.9.5) as
its database, on one Ubuntu 24.04 server. It holds no data and no secrets.

| Path | On the server | What it is |
|---|---|---|
| `shim/pg-shim.js`, `shim/twenty-fixes.js` | `/opt/acred-crm/shim` | Loaded into Twenty before it starts. Rewrites SQL the engine does not accept; fixes two answers of Twenty's record tools (counts as numbers, a clear error for a bad select value in a filter). |
| `policies/` | `/opt/acred-crm/policies` | Forkbase merge rules. |
| `deploy/aws/server/` | `/opt/acred-crm`, systemd, Caddy | `setup.sh` sets up a fresh server, `crm.sh` starts and stops Twenty, `Dockerfile` puts our front end in Twenty's image. |
| `deploy/aws/pack.sh` | | Packs a running copy into one file for `setup.sh`. The file holds secrets and is never committed. |
| `acred-app/` | installed in the workspace | The ACRED CRM app: data model (`model.mjs`), screens, rules. |
| `acred-setup.mjs`, `acred-layout.mjs`, `acred-roles.mjs`, `menu.mjs`, `acred.sh` | applied to the workspace | Lists, tabs, roles and the menu. |
| `skin/`, `skin.sh`, `brand.sh` | `/opt/acred-crm/front/skin` and the front end's icons | The ACRED look and the ACRED OS name. |
| `front.sh` | `/opt/acred-crm/front` | Fetches the front-end build. Its source is Twenty's own front end, changed in github.com/2090-labs/twenty, branch `acred` (commit 8a89ee4 is running). |

Not in this repository: the Twenty image, Forkbase and its engine (installed by `setup.sh`), the front-end build, the
data, `twenty.env`, `forkbase.toml` and every key.
