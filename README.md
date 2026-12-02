# LocalCode

A local-first fork of [OpenCode](https://github.com/anomalyco/opencode) with hosted/centralized behaviors removed.

## Differences from OpenCode

1. **No OpenCode attribution in commits or GitHub repos**
   - System prompts explicitly prohibit adding `Co-Authored-By`, `Generated with ...`, or other tool attribution to commits, PRs, issues, comments, or repository files unless explicitly requested.
   - Claude Agent provider settings disable commit and PR attribution (`attribution: { commit: "", pr: "" }`).
   - OpenCode Console GitHub PR/push shell watcher (`opencode-watches`) is removed.
   - Shell tool subprocesses do not inject `OPENCODE=1` or `AI_AGENT=opencode`.
   - Third-party provider attribution headers (`HTTP-Referer: https://opencode.ai/`, `X-Title: opencode`, etc.) are removed.
   - `/init` writes neutral `AGENTS.md` instructions without OpenCode branding.

2. **Only connected providers appear in the model picker**
   - OpenCode's auto-loaded free models (`opencode` / `opencode-go`) are removed and never auto-enabled.
   - Only providers you have explicitly connected (via credentials, environment variables, local servers like Ollama/LM Studio/vLLM, or config) appear in the model picker.
   - Unpaid/free-model upsell pickers are removed in both TUI and Web/Desktop UI.

3. **No automatic update on launch**
   - CLI launch update checks and 10-minute polling are removed.
   - Desktop (Electron) launch auto-update checks, auto-downloads, update feed publish URLs, and remote `changelog.json` fetches are removed.
   - Web/PWA launch service-worker auto-update checks are removed.
   - Server boot automatic plugin update checks are removed.

4. **No remote instructions updating from a central server**
   - OpenCode Console remote config, instructions, and skills polling (`opencode.ai/console`) is removed.
   - Remote HTTP(S) instruction and skill URL fetching is disabled (local files/directories only).
   - `.well-known/opencode` remote config manifest discovery and 10-minute polling are disabled.
   - Background `models.opencode.ai` catalog polling is disabled (always uses the bundled offline snapshot or local file).

5. **No telemetry or phone-home network calls**
   - Sentry crash reporting (`@sentry/solid` and `@sentry/vite-plugin`) and OTLP telemetry exporters (TS & Rust) are removed/disabled.
   - Built-in keyless third-party websearch proxies (`exa`, `firecrawl`, `parallel`, `tavily`, `tinyfish`), Anomaly push notification relays, Iroh public `n0.computer` relays, `@opentunnel/client` remote tunnels, and OpenCode Console/Zen usage limit fetches are removed/disabled.
   - Silent third-party UI fetches are removed: Google favicon proxy on markdown links, remote markdown media auto-loading, GitHub contributors/PR auto-fetches, TUI runtime Tree-sitter GitHub downloads, `opencode.ai` notification/project favicons, Electron Hunspell dictionary downloads, UTM tip toasts, and Ripgrep/CLI auto-downloads.
   - `*.opencode.ai` CORS trust and `opencode.ai` MCP OAuth CIMD metadata delegation are removed.

## Building Locally

Requires [Bun](https://bun.sh) `1.4.4+`:

```bash
bun install
bun run dev
```

Build a standalone `localcode` binary for your current platform:

```bash
bun run --cwd packages/cli build -- --single
```

The compiled binary is written to `packages/cli/dist/cli-<os>-<arch>/bin/localcode`.

## License

MIT
