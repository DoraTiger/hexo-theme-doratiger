[简体中文](./README.md) | English

# Hexo Theme DoraTiger

## Quick Start

#### 1. Set Up Hexo

If you don't have a Hexo blog yet, follow the [Hexo official docs](https://hexo.io/docs/) to install and create your site.

#### 2. Get the Theme

**Option A: Clone**

```bash
git clone https://github.com/doratiger/hexo-theme-doratiger.git themes/hexo-theme-doratiger
```

**Option B: Submodule**

```bash
git submodule add https://github.com/doratiger/hexo-theme-doratiger.git themes/hexo-theme-doratiger
git submodule update --init --recursive
```

#### 3. Install Renderer

Install the renderers for Pug templates and Stylus stylesheets in your Hexo site root.

```bash
npm install hexo-renderer-pug hexo-renderer-stylus
```

#### 4. Configure Theme

Edit `_config.yml` in your Hexo root:

```yaml
theme: hexo-theme-doratiger
language: en
```

Run theme initialization to generate config automatically:

```bash
hexo themeinit
```

With Hexo 5 or later, this generates `_config.hexo-theme-doratiger.yml` in your site root.

If you also need legacy-compatible config (`source/_data/doratiger_config.yml`), run:

```bash
hexo themeinit --legacy
```

#### 5. Create About Page

```bash
hexo new page about
```

Open `source/about/index.md` in your site and add the page type and layout to its front matter.

```markdown
---
title: about
type: about
layout: about
---

Your about page content.
```

## Update Theme

If your Algolia index still uses the old record IDs, run `hexo algolia` once after upgrading to replace the old records.

```bash
cd themes/hexo-theme-doratiger
git pull
```

Or via submodule:

```bash
git submodule update --remote
```

## Configuration

Follow the settings in template order in the [English configuration guide](./docs/CONFIG_en.md) or the [Chinese edition](./docs/CONFIG.md).

## Features Ready in the Theme

The theme gathers everyday blog features—search, sitemaps, post encryption, and image syncing—into Hexo extensions, reducing the work of assembling plugins so maintainers can spend more time on their content.

| Feature | How the theme provides it | Default | Extra setup when needed |
| --- | --- | --- | --- |
| Algolia search | `hexo algolia` index-management command and browser search UI | Off | Install `algoliasearch` in the site root to manage or preview the index |
| Local search | `doratiger_local_search` generator and browser search | Off | None |
| Sitemap | `doratiger_sitemap` generator for XML and TXT | On | None |
| Canonical | Self-reference by default; preferred site and per-page overrides, coordinated with sitemap/robots | On | None |
| Post encryption | Build-time AES-256-GCM + PBKDF2 filter | Off | None |
| Post image CDN | `hexo cdn sync/check/prune` and build-time URL rewrite | Off | A Qiniu bucket, CDN domain and access credentials |
| Multi-target builds, previews and publishing | `hexo multi-generate/multi-server/multi-push/multi-deploy`, one shared target profile | Off | `hexo-server` for previews, Git for target builds and publishing, write access to publish |
| Markdown editions | `hexo generate` publishes public posts as `.md` files and lists their links in `llms.txt` | Off | None |

If several domains publish the same content, set `canonical.base_url` to the site you want search engines to index. Leave it empty to use each page’s address on the current site. To set a canonical URL for one post, add `canonical` to its front matter.

Configure `multi_deploy` and each target’s publishing settings in `_config.hexo-theme-doratiger.yml` in your Hexo site root. Target files inherit the shared configuration. Use their `site` and `theme` sections for differences such as the domain or comment system. Use Hexo’s `skip_render` to publish standalone pages from `source` as written. [Standalone pages and static files](./docs/CONFIG_en.md#standalone-pages-and-static-files)

Run `hexo multi-server <target> --port 4003` to preview a target locally. Add `--static` to serve its latest build. Git uses a normal push by default. Running `hexo multi-push <target> --force` can overwrite remote commits. For GitHub Pages, set `publish.pages.enable` to generate `.nojekyll` and use `publish.pages.cname` for a custom domain.

`hexo multi-history <target>` shows local publishing records for that target. Run `hexo multi-clean <target>` to see which builds and records would be removed. Add `--apply --yes` to delete them. If a Git publication fails, add `--debug` to see which step failed.

Run `hexo algolia --target github --dry-run` to preview index entries for a target named `github`, or `hexo algolia --all --dry-run` to preview all targets. Omit `--dry-run` to update the corresponding remote indexes.

Install the SDK in your **Hexo site root** only when managing an Algolia index with `hexo algolia`:

```bash
npm install algoliasearch
```

The remaining features are ready with the theme. See the [Configuration Guide](./docs/CONFIG_en.md) for settings, commands, and when each feature is useful.

## Changelog

See [Changelog](./docs/CHANGELOG.md).

## Contributing

See [Contributing Guide](./docs/CONTRIBUTING_en.md).

## With Thanks to the Projects That Inspired DoraTiger

-   [Fan](https://github.com/fan-lv/Fan/)：Dark theme with dreamy starry sky effect.
-   [fluid](https://github.com/fluid-dev/hexo-theme-fluid)：Material Design style theme.
-   [gitment](https://github.com/imsun/gitment)：GitHub Issues-based comment system.
-   [valine](https://github.com/xCss/Valine)：Fast, simple, serverless comment system.
-   [twikoo](https://github.com/twikoojs/twikoo)：Simple, secure, free static site comment system.
-   [hexo-algolia](https://github.com/thom4parisot/hexo-algolia)：Reference for the Algolia indexing workflow.
-   [hexo-generator-search](https://github.com/wzpan/hexo-generator-search)：Reference for local-search index design.
-   [hexo-generator-sitemap](https://github.com/hexojs/hexo-generator-sitemap)：Reference for sitemap generation.
-   [hexo-blog-encrypt](https://github.com/D0n9X1n/hexo-blog-encrypt)：Reference for the post-encryption flow.

## Buy Me a Coffee

If this theme helped you, your support is appreciated.

| Alipay | WeChat |
| --- | --- |
| ![Alipay QR](./source/images/alipay.jpg) | ![WeChat QR](./source/images/wechat.jpg) |

If you use this theme for your own blog, please replace `post_extend.sponsor.alipay` and `post_extend.sponsor.wechat` in your `_config.hexo-theme-doratiger.yml` with your own QR code image paths.

## License

[MIT](./LICENSE)
