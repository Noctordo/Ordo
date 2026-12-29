# Ordo

Cloudflare Workers Builds tracks `dev`. Keep `master` aligned with [SukkaW/Surge](https://github.com/SukkaW/Surge).

Use Node 26 and pnpm 12.31.0. The native build expects a previous release in CI. From a clean checkout with dependencies installed, run:

```sh
git clone --depth 1 https://github.com/SukkaLab/ruleset.skk.moe.git public && rm -rf public/.git && pnpm run build
```

Deploy the static assets from `./public` to Worker `ordo`. Check the homepage and `/Addon/direct.list`, `/Addon/proxy.list`, and `/Addon/reject.list` after deployment. The starter lists contain comments only. Everything in Addon is public.
