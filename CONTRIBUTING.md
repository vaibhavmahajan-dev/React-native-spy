# Contributing to React Native Spy

Bug fixes, docs improvements, and new features are welcome. For larger changes,
[open an issue](https://github.com/vaibhavmahajan-dev/React-native-spy/issues/new/choose)
to discuss the proposal first. Please follow the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Getting set up

Fork the repository on GitHub and replace `YOUR-USERNAME` with your GitHub username.
Use Node.js 24 LTS (`nvm use` if you have nvm) to match CI.

```bash
git clone https://github.com/YOUR-USERNAME/React-native-spy.git
cd React-native-spy
git switch -c fix/describe-your-change
npm ci
npm run dev
```

`npm run dev` opens the Electron app with hot reload for the
renderer. To try your change against a real app, follow
[docs/getting-started.md](./docs/getting-started.md) to connect a React Native
project to it.

The landing page is a separate Vite app in [landing/](./landing):

```bash
cd landing
npm ci
npm run dev
```

## Before you open a pull request

For desktop changes, compile the Electron app and create an unpacked bundle for
your current platform:

```bash
npm run build:unpack
```

For landing-page changes, run `npm run build` from `landing/` after installing
its dependencies. CI checks the desktop packages on macOS, Windows, and Linux
and builds the landing page for pull requests.

## How the code is laid out

| Path | What lives there |
| ---- | ---------------- |
| `src/main/` | Electron main process: the WebSocket server, updater, project setup |
| `src/preload/` | The context-isolated IPC bridge |
| `src/renderer/` | React UI — one component per inspector panel |
| `src/shared/rnClient.js` | The client snippet injected into the user's RN app |
| `landing/` | Marketing site, deployed to GitHub Pages |
| `docs/` | User-facing documentation |

[docs/architecture.md](./docs/architecture.md) explains how the three processes
talk to each other. Read it before changing anything that crosses a process
boundary.

### One landmine worth knowing about

`src/shared/rnClient.js` builds the client snippet as a single JavaScript
template literal. A stray backtick or `${` inside that template will silently
break the generated snippet. If you touch that file, generate a snippet and
paste it into a real app before opening the PR.

## Style

There is no linter config yet, so match the file you are editing. A few things
the codebase does consistently:

- No semicolons, single quotes, 2-space indent
- Comments explain *why*, not *what* — most files open with a short block
  describing the component's job
- Design tokens live in `src/renderer/styles/theme.css`; use them instead of
  hardcoding colours, and add new themes to `themes.css`

## Commits and pull requests

Commits use [Conventional Commits](https://www.conventionalcommits.org/):
`feat(network): ...`, `fix(console): ...`, `docs: ...`, `chore: ...`.

Keep the PR description focused on what changed and how you verified it. If the
change is visual, include a screenshot. Push your branch to your fork, then open
a pull request against `main` and link any related issue.

## Reporting bugs

Use the [bug report form](https://github.com/vaibhavmahajan-dev/React-native-spy/issues/new?template=bug_report.yml).
Include your OS, app version, and whether the problem reproduces in a fresh
React Native project. Remove credentials, application data, and personal
information from any logs or screenshots you share.

## Security

Do not open a public issue for a security problem. See
[SECURITY.md](./SECURITY.md).
