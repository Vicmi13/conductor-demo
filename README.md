# conductor-demo

A small app for showing how Conductor can start each ticket with the right local environment.
No client code: a React web app, a profile API and a mock account service.

```
web/               React + Vite. Profile card and a "Book a visit" button
profile-api/       Node, no dependencies. GET /profile/:id, calls account-service
account-service/   Node mock, no dependencies. GET /accounts/:id returns name and plan
dev.sh             Starts one of three modes: full, api or ui
staging.sh         Pretend "staging" on fixed ports 4001 and 4002
```

## Modes

| Mode | What runs locally | What comes from "staging" |
|------|-------------------|---------------------------|
| `./dev.sh full` | web, profile-api, account-service | nothing |
| `./dev.sh api` | web, profile-api | account-service (4002) |
| `./dev.sh ui` | web | profile-api (4001) |

The ports come from `CONDUCTOR_PORT`. Conductor gives each local workspace 10 ports,
`CONDUCTOR_PORT` through `CONDUCTOR_PORT+9`; this app uses the first three
(web, profile-api, account-service). Outside Conductor it falls back to 5600.

The banner at the top of the page says which API the web app is using, local or staging.

## Conductor settings

Conductor keeps these in its own Settings, per person, not in the repo.

**Scripts tab, Setup script:**

```bash
npm install
cp .env.example .env
```

**Actions tab, Custom actions:**

- `Full local`: `./dev.sh full`
- `API local`: `./dev.sh api`
- `UI only`: `./dev.sh ui`

Leave Run mode on Concurrent, so two workspaces can run at the same time.

## Before the demo

1. Push this repo to your own GitHub account and add it to Conductor.
2. Open the two issues in `ISSUES.md` on GitHub.
3. In a normal terminal, from the main checkout: `./staging.sh`

## Try it without Conductor

```bash
npm install
./staging.sh                      # terminal 1
CONDUCTOR_PORT=5610 ./dev.sh api  # terminal 2, then open http://localhost:5610
CONDUCTOR_PORT=5630 ./dev.sh ui   # terminal 3, then open http://localhost:5630
```
