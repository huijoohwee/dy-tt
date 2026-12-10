# dy-tt

Source-preserving deployment of the `multi-d-tiktok-demo` work.

This repo now contains the two runtime owners for the demo:

- `agentic-base/`: UI, IndexedDB base engine, multi-dimensional table projection, and local dev server
- `agentic-gateway/`: TikTok Ads, Commercial Content API (`tiktok-adlib`), and Asset Library (`tiktok-asset`) connectors plus the live verification harness

## Main entrypoints

- Demo page: `agentic-base/demo/multi-d-tiktok-demo.html`
- Demo module: `agentic-base/demo/multi-d-tiktok-demo.mjs`
- Gateway live setup: `agentic-gateway/docs/tiktok-live-setup.md`
- Gateway verifier: `agentic-gateway/tools/tiktok-e2e-verify.mjs`

## Local run

1. Start the gateway from `agentic-gateway/`
2. Start the demo dev server from `agentic-base/`
3. Open `http://localhost:4174/demo/multi-d-tiktok-demo.html`

For real TikTok media, mirror the Cloudflare-managed secrets into `agentic-gateway/.env.tiktok.local` and follow `agentic-gateway/docs/tiktok-live-setup.md`.
