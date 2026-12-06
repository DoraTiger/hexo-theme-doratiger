# Hexo Theme DoraTiger configuration guide

[简体中文](./CONFIG.md) | [English](./CONFIG_en.md)

Keep theme settings in `_config.hexo-theme-doratiger.yml` in your blog's root directory. This guide identifies settings that belong in Hexo's site-wide `_config.yml` or in a post's front matter. The [theme configuration template](../_config.yml) contains the defaults.

When a setting appears in more than one file, the theme reads its defaults, the legacy `source/_data/doratiger_config.yml`, the site root’s `_config.hexo-theme-doratiger.yml`, then `theme_config` from the site’s `_config.yml`. Later values take precedence. Multi-target commands apply the selected target’s `theme` overrides last.

## Initialize the theme configuration (themeinit)

```bash
hexo themeinit
hexo themeinit --legacy
```

On Hexo 5 and later, `hexo themeinit` copies the theme template to `_config.hexo-theme-doratiger.yml` in the blog root. Use this file for new sites. For an older installation that also needs `source/_data/doratiger_config.yml`, add `--legacy` (`-l`). On Hexo versions before 5, the legacy file is the default and `--legacy` also creates the root file. Existing files are skipped unless you pass `--force` (`-f`), which overwrites them with the template.

## Part 1. Site layout and pages

### Global settings

```yaml
global:
  hello: true
  favicon: /images/favicon_default.png
  avatar: /images/avatar_default.png
```

`hello` prints a welcome message in the terminal after Hexo first generates the site. `favicon` sets the browser tab icon and `avatar` supplies the default profile image. Store images in your site's `source/images/` directory and use site-relative paths such as `/images/avatar.png`. Hexo's `url_for` adds the site's deployment prefix, including on a site served under `/blog/`.

### Sidebar

```yaml
sidebar:
  info:
    enable: true
    user:
    avatar:
    avatar_day:
    avatar_night:
    description:
  social:
    enable: true
    item:
      - { text: "Github", url: "https://github.com/DoraTiger" }
  toc:
    enable: true
    number: false
    depth: 3
  friendlink:
    enable: true
    item:
      - { text: "Example site", url: "https://example.com" }
```

`info.enable` shows the avatar, author, description and article counts. Omit `info.user` and `info.description`, or leave their YAML values null, to inherit Hexo's `author` and `description`. The default for `info.avatar` is `global.avatar`. Set `avatar_day` or `avatar_night` for a different image in either appearance. An unspecified variant uses the common avatar.

`social.enable` and `friendlink.enable` work independently of `info.enable`. Entries under `social.item` and `friendlink.item` each take display `text` and a destination `url`. Three to six social links fit comfortably in the sidebar.

On post pages, `toc.enable` shows the table of contents, `toc.number` enables numbering, and `toc.depth` specifies the deepest heading level to include. A depth of 2 or 3 keeps the desktop sidebar easy to scan. An individual post can set `toc_depth` in its front matter or use `toc_number: true` to enable numbering.

### Header navigation

```yaml
header:
  menu:
    - { key: "home" }
    - { key: "archives" }
    - { key: "categories" }
    - { key: "tags" }
    - { key: "about", url: "/about" }
  time:
    enable: true
```

`menu` lists links in display order. Each `menu[].key` looks up the `<key>.menu` label in `languages/*.yml`. Omit `menu[].url` for `home`, `archives`, `categories` or `tags` to use the corresponding Hexo directory. Supply a URL for other entries. The theme also has labels for `about`, `terms`, `privacy`, `redirect` and `page404`. Add a label to the language files when adding your own key. `time.enable` controls the clock at the top right.

### Footer

```yaml
footer:
  since:
    enable: true
    year: 2018
  beian:
    miit:
      enable: false
      text: "豫 ICP 备 xxxxxx 号 -1"
      link: "https://beian.miit.gov.cn"
    mps:
      enable: false
      text: "豫公网安备 xxxxxxxxxx 号"
      link: "https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=xxxxxxx"
      icon: "/images/police_beian.png"
  community_records:
    enable: false
    items:
      - name: "萌ICP备"
        text: "萌ICP备2026xxxx号"
        url: "https://icp.gov.moe/?keyword=2026xxxx"
        icon: "/images/community-records/moe-icp.png"
```

`since.enable` displays `since.year`, the current year and the author's name. For a mainland Chinese registration, enable the relevant entry under `beian` and supply its number in `text` and its lookup URL in `link`. `beian.miit` is the MIIT registration. `beian.mps` is the public security registration and also accepts an `icon`. The registration numbers are empty by default. The YAML above shows where to put your own.

`community_records` is an optional list for community registries. It starts with an empty `items` list. Each entry needs a `name`, display `text` and destination `url`, with an optional `icon`. The footer displays entries in configuration order. As space runs out, later community entries disappear first, giving the statutory registrations priority.

For a local icon, place the image in the site’s `source/images/` directory and enter its site-relative path, for example `/images/community-records/moe-icp.png`. Hexo adds the site’s deployment prefix. You can also use a full HTTPS URL. Icons fit inside a `1rem` square and keep their aspect ratio.

### Home page

```yaml
home:
  auto_excerpt:
    enable: true
    length: 200
  post_meta:
    date: true
    update: true
    categories: true
    tags: true
    excerpt: true
```

The home page first uses an existing excerpt, such as the text before `<!-- more -->`. For posts without an excerpt, `auto_excerpt.enable` selects an excerpt made from the plain text of the post. Turn it off to show the whole body. `auto_excerpt.length` limits the automatic excerpt to 200 characters by default.

The `post_meta.date`, `update`, `categories`, `tags` and `excerpt` switches control the publication date, last update, categories, tags and preview text respectively. Set `home.post_meta.excerpt` to false to hide the preview.

In Hexo's site configuration, `index_generator` accepts `path`, `per_page`, `order_by`, `pagination_dir` and `layout` to set the home page path, page size, sort order, pagination directory and layout. Sticky posts appear first.

### Post page

```yaml
post:
  post_meta:
    date: true
    update: true
    categories: true
    tags: true
    excerpt: true
  highlight:
    enable: true
    type: "highlight.js"
    line_number: true
    copy: true
  copyright:
    enable: true
    license: "CC BY-NC-SA 4.0"
    link: "https://creativecommons.org/licenses/by-nc-sa/4.0/"
    email: ""
```

Under `post_meta`, `date`, `update`, `categories` and `tags` select the metadata below the title. The template retains a `post.post_meta.excerpt` setting, but the post page renders the full body and has no separate excerpt.

`highlight.enable` enables the theme's syntax highlighting and code toolbar. `type` defaults to `highlight.js`. `line_number` and `copy` control line numbers and the copy button on code blocks that the theme formats.

`copyright.enable` controls the license notice. Set its name and URL with `license` and `link`. The post still displays its author and original URL when the license notice is off. The author's name comes from the post's `author` field or Hexo's `author`. The email address comes from the post's `email` field or `post.copyright.email`.

#### Copy code (post.highlight.copy)

```yaml
post:
  highlight:
    copy: true
```

`copy` shows a copy button on code blocks. The browser uses `navigator.clipboard` where available and falls back to `document.execCommand("copy")`.

#### AI assistance disclosure (post_extend.ai_declaration)

```yaml
post_extend:
  ai_declaration:
    enable: true
```

The theme displays a disclosure only for posts that name at least one tool. You can leave existing posts untouched or turn off disclosures site-wide with `enable: false`. In a post's front matter:

```yaml
ai:
  tools:
    - name: ChatGPT
      provider: OpenAI
      model: The model you used
  usage:
    - Organizing sources
    - Editing
  note: The tool helped organize the references at the end of the post.
```

- List the tools under `tools`. Each entry requires a `name` and can include a `provider` and `model`. Use `usage` for the tasks the tools helped with and `note` for any details.
- The link at the top of the post shows the tool name, or the number of tools if there are several. It leads to the full disclosure below the author, original URL and copyright details. The disclosure also appears when the license notice is off.
- Home page previews omit the disclosure. To leave it off a post, omit `ai` or set `ai: false`. The labels follow the site language. The tool names and other details appear as entered.
- The disclosure is public metadata even on encrypted posts. Leave confidential information out of it.

#### Reading time (post_extend.reading_time)

```yaml
post_extend:
  reading_time:
    enable: true
    wpm: 300
```

`enable` displays the character count and reading time. The theme strips HTML tags and whitespace from the rendered post, then divides the remaining character count by `wpm` (300 per minute by default). English text also counts by character. The estimate rounds up to the next minute, with a minimum of one minute.

#### Post QR code (post_extend.qrcode)

```yaml
post_extend:
  qrcode:
    enable: true
    size: 120
    tip: "" # Leave blank for the built-in caption
```

`enable` displays a QR code for the post's permalink. `size` is its size in pixels. Leave `tip` empty for the built-in caption in the active language. The QR code is hidden at viewport widths of 767px and below. The old `position` setting has no effect.

#### Sponsorship (post_extend.sponsor)

```yaml
post_extend:
  sponsor:
    enable: false
    tip: "" # Leave blank for the built-in caption
    alipay: "/images/alipay.jpg"
    wechat: "/images/wechat.jpg"
```

Set `enable: true` to show the sponsor button. `tip` supplies the panel text or uses the active language's caption when empty. Set `alipay` and `wechat` to your payment QR codes. Leaving either field empty hides that image. Replace the bundled example codes with your own before enabling the feature.

Use site-relative paths such as `/images/alipay.jpg` for images under `source/images/`. Hexo adds the site root via `url_for`.

### Archives

```yaml
archive:
```

The theme has no additional fields under `archive`. Set `archive_dir` and the archive generator's pagination options in the Hexo site configuration. Posts are organized by publication date.

### Categories

```yaml
category:
  enable: true
```

`category.enable` generates the category overview in Hexo's `category_dir`. Hexo's category generator manages individual category archives. If you turn the overview off, remove its link from `header.menu` as needed.

### Tags

```yaml
tag:
  enable: true
```

`tag.enable` generates the tag overview in Hexo's `tag_dir`. Hexo's tag generator manages individual tag archives. When disabling the overview, remove its link from `header.menu` as needed. Consistent spelling keeps related posts under the same tag.

### About page

```yaml
about:
  enable: true
```

`about.enable` controls the theme's `about/` generator. Hexo can still render an existing source page. Run `hexo new page about` to create `source/about/index.md`. The theme first looks for a page with `type: about` in its front matter, then falls back to the usual `about/index.md`. You can specify `layout: about` and disable comments on this page with `comments: false`.

### Terms of service (terms)

```yaml
terms:
  enable: true
  title: "" # Leave blank for the localized page title
  license: ""
  extra_content: ""
```

`enable` generates the terms page. Leave `title` empty for the localized heading. The body text follows the active language. With `license` empty, the page uses `post.copyright.license` and `post.copyright.link`. Entering a different license displays its name as plain text. `extra_content` appends custom HTML.

The contact address comes from `post.copyright.email`. The terms link to the privacy policy when that page is enabled.

### Privacy policy (privacy)

```yaml
privacy:
  enable: true
  title: "" # Leave blank for the localized page title
  extra_content: ""
```

`enable` generates the privacy page. Leave `title` empty for the localized heading. The body text follows the active language. `extra_content` accepts HTML. You can use it to document how your site uses analytics, comments or third-party resources.

### External link confirmation (redirect)

```yaml
redirect:
  enable: true
  source: "" # Defaults to Hexo config.title
  method: "exclude"   # include | exclude
  include:
  exclude:
```

`enable` enables confirmation for external links. `source` supplies the originating site's name, defaulting to Hexo's `config.title`. The `method` chooses which domain list to use.

- With `include`, only domains on the `include` list prompt for confirmation. An empty list matches none.
- With `exclude`, external links prompt unless the domain appears in `exclude`. Use it for sites such as a documentation host that visitors should reach directly.
- Rules match the exact domain and its subdomains. An entry for `example.com` matches `www.example.com`.

The generated HTML retains the original destination. Clicking a matching HTTP(S) link in a post or home page excerpt opens the confirmation page. Internal links open directly.

### 404 page (page404)

```yaml
page404:
  enable: true
  redirect_delay: 5000
```

`enable` generates the 404 page. `redirect_delay` sets the countdown before returning to the home page, in milliseconds (default 5000). Configure the hosting platform to serve the generated page for missing URLs. For Nginx:

```nginx
error_page 404 /404.html;
location = /404.html {
    root /path/to/hexo/public;
    internal;
}
```

### Appearance and layout

```yaml
style:
  appearance: "night"
  accent: "#E7A63A"
  accent_secondary: "#73C4F5"
  typography:
    font_size: "16px"
  layout:
    content_width: "46rem"
    sidebar_width: "18rem"
```

`appearance` chooses the initial color scheme. The default `night` shows the starry sky. Use `day` for daylight or `system` to follow the browser's color scheme preference. The header button saves an individual visitor's choice in their browser.

`accent` supplies the primary action and selection color. `accent_secondary` highlights links and secondary indicators. The day palette darkens these colors for use on a light background. Check custom colors in both appearances. Buttons, cards and code blocks share the theme palette.

`typography.font_size` sets the base font size. A typical range is 14px to 18px. `layout.content_width` sets the base maximum width for the home and post content areas. A range of 42rem to 50rem is a starting point for long articles. The desktop layout also reserves space for the sun or moon and applies wider layouts at 1600px and 2560px.

`layout.sidebar_width` sets the desktop sidebar width. The sidebar is hidden below 1280px. The header has its own breakpoint and switches to a full-screen menu at 767px and below.

### Feature resources

```yaml
resource:
  enable_cdn: false
```

`resource.enable_cdn` selects CDN or local resources globally. Feature resources load according to the active feature and provider. Search uses `resource.algolia`, statistics uses `resource.busuanzi`, and comments use `resource.gitment`, `resource.valine` or `resource.twikoo`. Comment assets load only on pages that mount the comment widget.

Highlighting defaults to `resource.highlight.js` (`highlight.js` is one YAML key containing a period). The template includes paths for `prism.js`, which is not listed as a supported alternative. The built-in encryption feature does not load the legacy `resource.hbe` entry.

A blank per-resource `enable_cdn` inherits the global setting. An explicit `true` selects `cdn` and `false` selects `local`. The default `busuanzi` entry selects its CDN and supplies only the hosted script.

Fill in the relevant path lists under `local.css`, `local.js`, `cdn.css` and `cdn.js`. Hexo resolves local paths with `url_for`. CDN links use the supplied URL. An optional `script` adds inline initialization code. Override versions or paths in the site's theme configuration. See the [theme configuration template](../_config.yml) for the bundled resource definitions.

| Resource name under `resource` | Asset fields in the default template |
| --- | --- |
| `busuanzi` | `cdn.js` |
| `highlight.js`, `prism.js` | `local.css`, `local.js`, `cdn.css`, `cdn.js`, `script` |
| `gitment`, `algolia` | `local.css`, `local.js`, `cdn.css`, `cdn.js` |
| `twikoo`, `valine`, `hbe` | `local.js`, `cdn.js` |

### Site-wide third-party resources

```yaml
thirdparty:
  font_awesome:
    enable_cdn:
    local: { css: ["/lib/font-awesome/@6.7.2/css/all.min.css"] }
    cdn: { css: ["https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"] }
  mathjax:
    enable_cdn:
    local: { js: ["/lib/mathjax/@3.2.2/tex-mml-chtml.js"] }
    cdn: { js: ["https://www.unpkg.com/mathjax@3.2.2/es5/tex-mml-chtml.js"] }
```

Resources under `thirdparty` load across the site. Defaults include the `font_awesome` icon font and the `mathjax` equation renderer. `thirdparty.<name>.enable_cdn` inherits the global setting unless explicitly set. Supply local or CDN `css` and `js` lists in `local` and `cdn`. The optional `script` field supplies inline initialization. To change one library's source, set its own `enable_cdn` and use URLs reachable by your readers.

### Languages

```yaml
# Hexo site configuration in _config.yml
language: zh-Hans
```

Set Hexo's `language` in the site's own `_config.yml`. The `languages/` directory contains `zh-Hans` (Simplified Chinese), `zh-Hant` (Traditional Chinese) and `en` (English). Keep custom interface text in language files.

## Part 2. Theme extensions

### Pinned posts

```markdown
---
sticky: 100
---
```

Set `sticky` in a post's front matter. On the home page, higher numbers come first. Posts with the same weight follow Hexo's home-page sort order. Values such as 10, 50 and 100 leave room to adjust the order later.

### Post encryption (encrypt)

```yaml
encrypt:
  enable: true
  abstract: "" # Leave blank to use the current language
  message: ""
  wrong_pass_message: ""
  tags:
    # - name: "private"
    #   password: "shared-password"
```

Encryption is off by default. With `enable: true`, Hexo encrypts the post body using AES-256-GCM at build time. Readers enter the password in their browser. Serve these posts over HTTPS.

- `abstract` replaces the home-page excerpt and appears above the password field. `message` is the input placeholder. A post can override either in its front matter. `wrong_pass_message` is the message for an incorrect password. Empty values use the current language's text.
- `tags` accepts a list of rules with a tag `name` and a shared `password`. The first matching rule wins. A post's own `password` takes precedence.
- Both local search and Algolia exclude posts with a password or matching encryption rule unless you set `search: true` on the post. This publishes only metadata such as the title and link.
- The built-in encryption filter ignores the legacy settings `encrypt.theme` and `encrypt.wrong_hash_message`.

### Search (search)

```yaml
search:
  enable: true
  type: "algolia"   # algolia | local
```

Search is off by default. Enable it to display the search control in the header. The default provider is `algolia`. For smaller sites, `local` generates and searches a static index. Algolia handles larger collections and more complex searches.

#### Algolia search

```yaml
search:
  algolia:
    app_id: "YOUR_APP_ID"
    api_key: "" # The indexing key can come from the environment
    search_key: "YOUR_SEARCH_ONLY_KEY"
    index_name: "blog"
    fields:
      - title
      - slug
      - excerpt
      - permalink
      - date
      - updated
      - tags
      - categories
      - layout
    hit:
      per_page: 10
      empty: "" # Leave blank to use the current language
      placeholder: ""
```

- Set `app_id` and `index_name` to your application's ID and index name. The CLI uses `api_key` to write records. Give the browser a separate, public, search-only key in `search_key`. The browser has no fallback to the indexing key.
- The corresponding environment variables are `ALGOLIA_APP_ID`, `ALGOLIA_INDEX_NAME`, `ALGOLIA_API_KEY` and `ALGOLIA_SEARCH_KEY`. They override the theme settings. A CI secret can have any name if the workflow maps it to the corresponding environment variable.
- `fields` selects the fields to index. Keep `title` and `permalink` so results have a label and a working link. A password-protected post explicitly included in search publishes only public metadata.
- `hit.per_page` sets the number of results on each page. `hit.placeholder` and `hit.empty` set the search prompt and empty-state message. Leave them blank to use the current language.

Run `npm install algoliasearch` in the blog root to install the SDK for indexing and `--dry-run`. The browser needs the application ID, index name and read-only search key.

Run `hexo algolia --dry-run` to preview records from the current source files. The command follows Hexo's scheduled-publication settings and each post's `search` setting. Running `hexo algolia` clears the remote index and rebuilds it. With `--clean false`, old records remain. Run a full rebuild after you move, rename, delete or exclude a post.

#### Local search

```yaml
search:
  local:
    hits:
      per_page: 10
    path:
      - search.json
    field:
      - post
      - page
    field_merge_strategy: "merge"   # merge | replace
    content: false
    content_max_length: 5000
    hit:
      placeholder: "" # Leave blank to use the current language
      empty: ""
```

- `hits.per_page` caps the number of matches in the single result list.
- `path` sets the index file path and defaults to `search.json`. If you supply a list, the first path is used.
- `field` selects posts (`post`), source pages (`page`), or both. Each URL appears once.
- `content` controls whether the index includes the body. By default it contains only metadata and an excerpt of up to 200 characters for an ordinary entry. When `content: true`, `content_max_length` caps each indexed body at 5000 characters by default.
- `hit.placeholder` and `hit.empty` change the input prompt and empty-state text. Leave them blank to use the current language.

To omit an individual post, add this to its front matter.

```markdown
---
search: false
---
```

To make a password-protected post findable by title, set `search: true` on that post. Its body and excerpt stay out of the index.

#### How local-search overrides merge

`search.local.field_merge_strategy` defaults to `merge`. If the blog’s theme YAML and the site’s `theme_config` both specify `field`, Hexo merges the lists by position. To index posts only, set `field_merge_strategy: replace` and `field: [post]` in the higher-priority configuration. In a multi-target configuration, the target’s `field` list replaces the shared list.

### Post images on a CDN (cdn_image)

This feature is off by default. It uploads local images referenced in published post bodies to Qiniu Kodo and preserves their file format. It leaves the Markdown source untouched and skips `public/`, front matter, theme assets and external URLs.

```yaml
cdn_image:
  enable: true
  provider: qiniu
  public_base_url: https://cdn.example.com
  key_prefix: images
  manifest_path: plugins/cdn_image/.hexo-cdn-image-manifest.json
  fallback:
    enable: true
  qiniu:
    bucket: your-bucket
    region: z0
    access_key: ""
    secret_key: ""
```

- `provider` currently supports `qiniu`. Set `public_base_url` to the public HTTP(S) address for reading images, `qiniu.bucket` to the Kodo bucket name, and `qiniu.region` to the bucket's region code.
- Object keys retain the local logical path under `key_prefix`, which defaults to `images`. A post referencing `/images/a.png` from `source/images/a.png` uploads it as `images/images/a.png`.
- Supply the key pair in `qiniu.access_key` and `qiniu.secret_key` or in the environment. For each key the theme first checks `QINIU_AccessKey` or `QINIU_SecretKey`, then the uppercase alias `QINIU_ACCESS_KEY` or `QINIU_SECRET_KEY`, then the theme configuration. Keep credentials out of public repositories.
- `manifest_path` accepts an absolute path or a path relative to the Hexo root. It defaults to `plugins/cdn_image/.hexo-cdn-image-manifest.json`. To reuse upload records in CI, make this file available to the next build. The theme leaves the host repository's Git policy to you.
- `fallback.enable` is off by default. Turn it on to keep a local candidate for each rewritten URL. If the CDN image fails to load, a browser listener retries once with the image published alongside the site. With fallback disabled the theme omits the listener and the fallback attributes.

Run these commands from the Hexo site root.

```bash
hexo cdn sync
hexo cdn check
hexo cdn prune
```

Enable the feature and set the bucket, region and credentials, then run `hexo cdn sync` to upload new or changed images referenced by posts. A sync skips files whose digest and object key still match. Subsequent `hexo generate` runs use the manifest to replace image URLs in the rendered posts. If Hexo’s `future` setting is `false`, images referenced only by a scheduled post stay local until publication.

`check` compares local files with the manifest offline. `prune` previews objects in the manifest that posts no longer reference. Run `hexo cdn prune --apply --yes` to delete those objects. If a network or storage error interrupts cleanup, rerun the command. It skips objects already deleted.

### Visitor statistics (statistics)

```yaml
statistics:
  enable: true
  type: "counter"   # busuanzi | counter
```

Statistics are off by default. The default provider is `counter`. Choose `busuanzi` to use the hosted service. A self-hosted counter avoids depending on the availability of a third-party service.

#### Busuanzi

```yaml
statistics:
  busuanzi:
    pv: true
    uv: true
```

Both flags default to `true`. The `pv` flag shows page views on a post and site views elsewhere. The `uv` flag shows site-wide unique visitors on non-post pages. Counts depend on the service being reachable from the visitor's network.

#### Self-hosted counter

```yaml
statistics:
  counter:
    api: ""
    uv: true
```

- `api` is the address of your counter endpoint. For an endpoint named `/count`, the request is `GET /count?page=<path>&uid=<visitor-id>`. The JSON response can include `site_pv`, `site_uv`, `page_pv` and `page_uv`.
- `uv` chooses the metric shown in the footer. The default, `true`, shows unique visitors. Set it to `false` to show views. A post also displays the same metric for the current article.
- If `api` is empty or the request fails, the footer labels the counts as local to this browser. PV then counts visits made with this browser, and UV counts one visitor.

### Comments (comment)

```yaml
comment:
  enable: true
  type: "twikoo"   # gitment | valine | twikoo
```

Comments are off by default. Enable them in the site root's `_config.hexo-theme-doratiger.yml` to display a thread on posts and the About page. Set `comments: false` in a page's front matter to close that thread. The default provider is `twikoo`.

Enter your comment service settings under the selected provider. The theme loads its library only on pages with a comment section. Set the library URLs under `resource.gitment`, `resource.valine` or `resource.twikoo`. A provider’s `enable_cdn: false` selects local assets. Leave the setting blank to inherit `resource.enable_cdn`.

#### Gitment (GitHub Issues)

```yaml
comment:
  enable: true
  type: "gitment"
  gitment:
    owner: "example-user"
    repo: "blog-comments"
    client_id: "GitHub OAuth App Client ID"
    client_secret: "GitHub OAuth App Client Secret"
```

`owner` is the account or organization that owns the repository named by `repo`. Gitment stores the comments as issues there. The upstream client requires the GitHub OAuth App's `client_id` and `client_secret` in the browser. Anyone viewing a Gitment-enabled page can read the secret, even if the configuration repository is private. [Gitment's initialization example](https://github.com/imsun/gitment#3-render-gitment)

#### Valine (LeanCloud)

```yaml
comment:
  enable: true
  type: "valine"
  valine:
    appId: "LeanCloud AppID"
    appKey: "LeanCloud AppKey"
    placeholder: "Leave a comment"
```

Use the LeanCloud application's `appId` and `appKey`. The optional `placeholder` sets the prompt in the comment box. If the thread does not appear, check the application's allowed domains and security settings.

#### Twikoo (self-hosted or cloud function)

```yaml
comment:
  enable: true
  type: "twikoo"
  twikoo:
    envId: "https://comments.example.com"
```

Set `envId` to your Twikoo environment ID or service URL. If the widget does not appear, check `comment.enable`, the page's `comments` setting, `comment.type` and the library URLs under `resource.twikoo`.

### Page titles and descriptions

Set `description` in front matter to supply a page description. Otherwise, the terms and privacy pages use their localized introductions first. Other pages use up to 160 characters of the excerpt or body, then fall back to the site description or page title. Inline code is preserved. Code blocks, scripts and styles are skipped. Built-in category and tag pages use localized titles. Paginated pages include the page number in their titles.

### Canonical URLs (canonical)

Set the preferred base in the site's `_config.hexo-theme-doratiger.yml`.

```yaml
canonical:
  enable: true
  base_url: ""  # Empty uses the Hexo url/root, e.g. https://primary.example.com/blog
```

- Pages are self-canonical by default. `base_url` can select a preferred site and an optional subdirectory. It accepts HTTP or HTTPS and excludes credentials, query strings and fragments. With `enable: false`, the theme omits canonical tags and uses current-site URLs in the sitemap.
- Mapping replaces the whole deployment prefix. For example, `/overseas/post/` on a mirror can point to `/blog/post/` on the primary site. Keep the relative routes the same, or set an explicit canonical for a post whose route differs.
- Each home page, article, source page, category, tag, archive and page of results points to its own equivalent. Automatic URLs omit the trailing `index.html`, follow `pretty_urls.trailing_html` for other `.html` routes, encode non-ASCII path characters and drop query strings and fragments.
- The theme omits canonical tags on the 404 page, the external-link confirmation page and unpublished posts. Static files and pages with `layout: false` bypass the theme's head template.
- In front matter, use `canonical: "https://original.example.com/article/"` for an absolute override or `canonical: false` to omit the tag on that page. Explicit URLs keep their query string and drop the fragment. If you see `CANONICAL_CONFIG`, check the URL format.
- An article's JSON-LD `mainEntityOfPage` uses the canonical URL, or the current URL when canonical is disabled. `og:url`, navigation, search, comments, QR codes and copyright links use the current deployment.
- Ordinary and multi-target builds follow the same rules. A target inherits the shared preference. Set `theme.canonical.base_url: ""` in the target to use self-references there.

Search engines use the canonical URL as a preference. Avoid adding a second canonical or sitemap plugin. Allow crawlers to visit the mirror to read the canonical tag. After a change, run `hexo clean && hexo generate` and remove stale sitemap files when deploying. [Google's canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Hexo URL helpers](https://hexo.io/docs/helpers#full-url-for)

### Robots (robots)

```yaml
robots:
  enable: true
  disallow:
    - /admin/
    - /api/
    - /tmp/
```

`enable` controls generation of `robots.txt`. Each entry in the merged `disallow` list produces a `Disallow` line. The example shows the defaults. Setting a canonical on another domain does not add a crawl restriction. A `Sitemap` line appears for each sitemap file the theme will generate, using the current deployment's `url/root`. Disabling sitemaps or filtering out every entry omits those lines.

### Sitemap (sitemap)

```yaml
sitemap:
  enable: true
  format: "both"     # xml | txt | both
  changefreq: "weekly"
  priority:
    home: 1.0
    post: 0.8
    page: 0.6
    category: 0.5
    tag: 0.5
    archive: 0.4
```

- `enable` defaults to `true`. Choose `xml`, `txt` or the default `both` for `format`.
- `changefreq` is the XML frequency for posts. It defaults to `weekly` and accepts `always`, `hourly`, `daily`, `weekly`, `monthly`, `yearly` or `never`. The home page uses `daily`, source pages use `monthly`, and categories, tags and the archive landing page use `weekly`.
- `priority` sets XML priorities from 0.0 to 1.0 for each kind of page.
- Set `sitemap: false` in front matter to omit a post or source page while retaining its canonical tag. With canonical enabled, only self-canonical URLs appear. Same-site aliases, cross-domain mirrors and pages with `canonical: false` stay out. A mirror with explicitly self-canonical pages can publish a sitemap containing those pages alone. With no eligible entries, the theme omits both files.
- XML and TXT share the same URLs and respect Hexo's subdirectory and pretty-URL settings. They list the home page, posts, source pages, categories, tags and the enabled archive landing page. The generator does not enumerate every page of results.

---

## Multi-target builds, previews and publishing (multi_deploy)

Set `multi_deploy.enable: true` in `_config.hexo-theme-doratiger.yml` at the site root to enable multi-target commands. The default is off. Target builds and publishing require Git. For local previews, also install `hexo-server` in the blog.

```yaml
multi_deploy:
  enable: true
  work_dir: plugins/multi_deploy
  fingerprint_env: []
  cleanup:
    keep_builds: 3
    keep_records: 20
  targets:
    cn:
      config: doratiger_config.cn.yml
      publish:
        type: git
        repo: /absolute/path/to/cn.git
        branch: pages
    global:
      config: doratiger_config.global.yml
      publish:
        type: git
        repo: /absolute/path/to/global.git
        branch: pages
```

The main theme configuration owns the switch, work directory, retention settings, environment fingerprint, target names and file paths, and every `publish` setting. The theme repository's `_config.yml` supplies defaults. `targets` defaults to an empty map. Configure at least one target and create the file named in each target's `config`. Targets selected together must have distinct repository and branch combinations.

A target file accepts two top-level keys, `site` and `theme`. For example, put the following in `doratiger_config.cn.yml` at the site root.

```yaml
site:
  url: https://cn.example.com
  root: /
theme:
  footer:
    beian:
      miit:
        enable: true
      mps:
        enable: true
  comment:
    enable: false
```

Each target inherits the settings it omits. For example, if the overseas site uses the shared domain and content and only needs to enable the configured comment provider, put `theme.comment.enable: true` in its target file.

- `config` points to a YAML file. Relative paths start at the Hexo site root. Keep target files outside the site's source directory, the theme's source directory and the multi-target work directory. Ordinary builds do not load these files.
- `site` overrides the shared site `_config.yml`. The keys `theme_config`, `theme`, `deploy`, `source_dir`, `public_dir`, `code_dir` and `i18n_dir` are reserved, even if you repeat their existing values. Put theme settings under `theme`. The effective site configuration must have `render_drafts` disabled.
- `theme` overrides the shared theme configuration, including the site’s `theme_config`. Nested maps merge by key, and target arrays replace shared arrays. Keep `multi_deploy` in the main theme configuration.
- Target names start with a lowercase letter and may contain lowercase letters, digits, underscores and hyphens. The maximum length is 48 characters. The name `input` is reserved for snapshots.
- Git publishing requests a `blob:none` filter to avoid downloading files that the new build will replace. For a self-hosted Git server, enable `uploadpack.allowFilter=true` in the destination bare repository. Servers without filtering still work, but transfer the old file objects.
- `work_dir` defaults to `plugins/multi_deploy` under the Hexo root. It holds input copies, builds, publication records and temporary Git directories. Add it to the host repository's ignore rules if desired. Keep it inside the site root and separate from the site's source, theme, public output, `scripts`, `scaffolds`, `node_modules` and `.git` directories.
- `fingerprint_env` lists environment variable names that affect rendering. Their values contribute to the build fingerprint without being stored as plain text. Reproducing a build can also depend on undeclared variables or live services.
- `publish` is required to build or publish a target. Development previews and target-specific Algolia indexing can use a target without it. The supported type is `git`. Both `repo` and `branch` are required. Repository locations can be absolute local paths, SSH addresses or HTTPS URLs. Keep credentials out of the URL. Publishing leaves global Git settings alone.
- `publish.message` is an optional nonempty single-line commit message. It defaults to `Publish <target>`. The theme appends the `Doratiger-Target` and `Doratiger-Artifact` trailers. The message accepts literal text only.
- `publish.name` and `publish.email` independently override the author's and committer's name and email for that target. An omitted field follows the host repository's Git configuration or its `GIT_AUTHOR_*` and `GIT_COMMITTER_*` environment. Git authentication uses separate credentials.
- `publish.token` accepts an environment variable reference such as `"$BLOG_GIT_TOKEN"` for an HTTPS remote. Export the variable in the shell or CI. Its value must contain no spaces or control characters. The command does not load `.env`. Builds and dry runs accept an unset token variable. An actual push requires a nonempty value. Rotation requires a new build only if the variable appears in `fingerprint_env`. Token authentication requires Git 2.31 or later with `--config-env` support.
- `publish.username` sets the HTTP Basic username used with a token. It defaults to `git`; use the value your host expects, such as an account name, `oauth2` or `x-access-token`. The token serves as the password. With no token configured, Git uses the system's SSH agent or credential helper.
- Use the final repository URL for token authentication. Git rejects HTTP redirects in this mode. Supply tokens only in a trusted build environment, since installed plugins and other processes running under the same account may have access to environment variables.

```bash
hexo multi-generate cn --dry-run
hexo multi-generate --all
hexo multi-push cn
hexo multi-push cn --force
hexo multi-deploy --all
```

Select one target by name or use `--all`. `multi-generate` builds the site locally. `multi-push` publishes the latest artifact for the target. If it is missing or stale, build the target again. `multi-deploy` runs both steps and builds every selected target before publishing the first. Add `--dry-run` to preview the operation. Use ordinary Hexo commands to preview drafts.

Before publication the command checks the input fingerprint and every artifact file. Regenerate after changing an article, the theme, the target configuration or an artifact. Pushing the same artifact twice creates no extra commit. Separate builds may differ if a plugin uses the current time, randomness or an external service.

### GitHub Pages artifacts

To publish a target to GitHub Pages, set `pages.enable` under `multi_deploy.targets.<target>.publish` in the main theme configuration.

```yaml
publish:
  type: git
  repo: git@github.com:example/blog-pages.git
  branch: pages
  pages:
    enable: true
    cname: www.example.com
```

`pages.enable` defaults to `false`. When enabled, the build writes `.nojekyll` to the artifact. Hexo's `include` list needs no entry for this generated file. The optional `cname` accepts a bare domain name, in Punycode for internationalized names. Protocols, ports, paths, wildcards and IP addresses are invalid. The theme never infers it from the site's `url`. Omitting it skips automatic `CNAME` generation. A `CNAME` normally produced from source is preserved, including when Pages support is off.

A `CNAME` file in the source or generated output must match the configured domain, ignoring case and surrounding whitespace. Conflicts stop the build with `MULTI_PAGES_CONFLICT` and leave the source untouched. Invalid settings produce `MULTI_PAGES_CONFIG` with a message in English, Simplified Chinese or Traditional Chinese.

`multi-generate` and `multi-deploy` create the Pages files. Use `multi-server --static` to inspect the artifact. Configure the publishing source and custom domain in GitHub Pages, and set up DNS and HTTPS for the domain.

### Standalone pages and static files

Multi-target builds include the posts, pages and static files in `source/`. The site’s build output and the `public/` directory and `db.json` at the theme root are excluded. Private files and directories such as `.env`, `.env.*`, `.git`, `.worktrees`, `.deploy_git`, `node_modules` and `.multi-context.json` are excluded even if listed in `include`.

Use Hexo's `skip_render` to publish a standalone HTML tool or static site with its own layout.

```yaml
# Shared site _config.yml. Paths are relative to source.
skip_render:
  - "tools/**"
include:
  - ".nojekyll"
exclude:
  - "tools/private/**"
```

For example, `source/tools/demo/index.html` becomes `/tools/demo/` under the target's `root`. These settings also work under `site` in a target file. Target arrays replace shared arrays, so include every pattern you want to keep. Hexo's `include` handles ordinary dotfiles, and `exclude` or `ignore` excludes resources. No extra theme switch is needed. Public JSON files must contain only data intended for readers.

`include` controls build output. An HTTP server may still hide dotfiles. For example, `.nojekyll` can be present and usable by Pages even though ordinary `hexo server --static` does not serve it over HTTP by default.

### Local target previews

```bash
hexo multi-server cn --port 4003
hexo multi-server global --port 4004
hexo multi-generate global
hexo multi-server global --static --port 4005
```

`multi-server` uses the selected target’s configuration and needs no Git publishing credentials. It previews one target at a time. To compare sites, start each in its own terminal on a different port.

- Development mode watches posts, static files, the theme and configuration. After saving changes, wait for the server to restart and refresh the browser.
- `--static` serves a copy of the latest build. If the artifact is missing, out of date or fails verification, run `hexo multi-generate <target>` first. Restart the static preview to see a new build. Both preview modes load Hexo plugins.
- `--port` or `-p` accepts 1–65535 and defaults to 4000. If the port is in use, choose another one.
- `--ip` or `-i` takes an IPv4 address and defaults to `127.0.0.1`. To preview from a phone on your LAN, use `--ip 0.0.0.0` and limit which devices can reach the port.
- `--draft`, `--config`, `--output` and `--force` are rejected. Development previews also exclude drafts. Restart the command after changing shell environment variables or installing dependencies.
- Restart the preview after correcting a configuration error, switching themes or changing the work directory.
- Ctrl+C or SIGTERM stops the preview and removes its temporary directory. After an abrupt shutdown, a `doratiger-multi-preview-*` directory containing a copy of the configuration may remain in the system temporary directory. Before removing it, check the hostname and PID in `owner.json` and confirm the process has stopped.

Local previews connect to the target’s configured comment and analytics services. To try posting a comment or recording a visit, point the preview target at a test service.

### Publishing and recovery

Use a dedicated output branch. A normal push creates the branch if necessary. For an existing branch, the tip commit must contain the target's matching `Doratiger-Target` trailer or the command stops with `MULTI_OWNERSHIP`. The marker helps prevent accidental takeover. The Git host still controls write access.

The publisher keeps the history it fetched and removes old pages that are absent from the artifact. It uses its own temporary checkout, leaving the host source checkout and ordinary `.deploy_git` directory alone. A rejected or non-fast-forward push reports `MULTI_GIT`. Check credentials and remote changes, then retry that target. If the remote already received the artifact, the next run compares the actual Git tree and avoids a duplicate commit.

`multi-push --force` runs `git push --force` for one target or `--all`. It can take over an existing branch and overwrite someone else’s recent commits. Use it only on a dedicated publishing branch. A takeover records the target’s ownership even when the artifact matches the remote contents. The remote’s branch protection rules still apply.

Targets run in order. A failure stops subsequent work, and previously pushed targets stay published. The log lists each target's stage. The work directory has a single exclusive lock. If you see `MULTI_LOCK`, inspect the PID and hostname in `<work_dir>/lock` (by default `plugins/multi_deploy/lock`). Remove a stale lock only after confirming its owner has exited. Build copies and publication attempts can take substantial disk space. Use the cleanup command below to reclaim it, and publish only the artifact.

### Local publication history and cleanup

If `multi-generate`, `multi-push` or `multi-deploy` reports `MULTI_GIT_MISSING`, install Git or update `PATH`, then check `git --version`. A target build also uses Git to validate the publishing branch name.

To troubleshoot Git errors, add `--debug` to `multi-generate`, `multi-push` or `multi-deploy`, for example `hexo multi-push cn --debug`. The `[multi-debug]` line shows the Git operation, exit code, elapsed time and an error category such as authentication, network, timeout or a remote rule rejection.

```bash
hexo multi-history cn
hexo multi-history --all --limit 10
hexo multi-history --all --json --silent

hexo multi-clean cn                  # Preview by default
hexo multi-clean --all --dry-run     # Explicit preview
hexo multi-clean cn --apply --yes    # Delete the listed data
hexo multi-clean --all --apply --yes
```

`multi-history` lists local records from `<work_dir>/history/` for the selected targets, newest first. `--limit` defaults to 20 records across those targets. For scripts, use `--json --silent` to get JSON without the Hexo startup logs.

After acquiring the work lock, `multi-push` and `multi-deploy` create one local record per selected target. Each record includes the target, operation, timestamps, branch, force flag, artifact ID, commit SHA when available, phase and a redacted error code. Failures in configuration, identity, credential or lock checks before the run begins create no record. Generating and dry runs also create no publication records.

Results are `published`, `unchanged`, `failed`, `skipped` (an earlier target failed) and `unconfirmed`. An interrupted push or a lost response may leave the result `unconfirmed`. Compare the commit SHA in the record with the remote branch to check whether the push arrived.

`cleanup.keep_builds` and `cleanup.keep_records` are positive integers and default to 3 and 20 per target. They take effect when you run cleanup. The artifact referenced by the latest pointer is always retained, even if it falls outside the most recent builds. Records and artifacts have separate retention rules, so a record can survive its local artifact.

`multi-clean` shows what it will keep, why it will keep it, what it can remove and how many bytes that would free. To delete, pass both `--apply --yes`. Combining those with `--dry-run` or passing `--force` is rejected. Cleanup covers old builds, incomplete build copies, finished Git attempt directories and excess records. A shared input is removed only when no target uses it. Cleaning one target preserves the rest. `--all` selects currently configured targets, leaving data for removed targets outside that selection.

Both preview and deletion refuse an active work lock. Deletion uses the same lock as builds and publication. Unexpected symlinks, paths outside the work directory, unknown directory structures or uncertain ownership stop cleanup. Source files, remote repositories and the latest pointer are left intact. Deleted data bypasses the trash. Rebuilding creates new artifacts but cannot recreate deleted publication records.

Inspect unrecognized directories before cleaning them up by hand. For example, an interrupted Git initialization can leave a temporary directory without its expected `.git/config`.

To retain publication records across disposable CI runners, save `<work_dir>/history/` as a workflow artifact or use a persistent work directory.

### CDN, search and third-party plugins

If you use the post image CDN, run `hexo cdn sync` before building. Each target needs a manifest that matches its bucket, public base URL and object key prefix.

Local search indexes and sitemaps are generated per target. Update a remote Algolia index explicitly.

```bash
hexo algolia --target github --dry-run
hexo algolia --target github
hexo algolia --target github --clean false
hexo algolia --all --dry-run
hexo algolia --all
```

Use `--target` to index posts with that target’s `site` and `theme` settings. An indexing-only target can omit `publish`. Add `--dry-run` to see the index name, site URL and records before writing. Without a target option, `hexo algolia` reads the current posts using the shared configuration.

`--all` processes targets with Algolia enabled in their `multi_deploy.targets` order. `--dry-run` and `--clean false` apply to each target. A failure stops later targets. Earlier updates remain in place. If a write is interrupted, check the affected remote index before retrying.

Use a separate `theme.search.algolia.index_name` for each domain. If you see `MULTI_ALGOLIA_ENV`, unset `ALGOLIA_INDEX_NAME` or set it to the same value as the target’s index name.

Each record’s `objectID` comes from the post’s source-relative path. With `--clean false`, updates to a file at the same path replace its existing record. Run a full rebuild with the default settings after upgrading from older record IDs, moving or deleting files, or marking a post as encrypted or excluded from search. This clears records that would otherwise remain in the index.

The isolated site copies the source, theme, host scripts and configuration and reuses installed npm dependencies. Extra host files and `.env` are outside the snapshot. Check plugins that read files elsewhere in the host checkout. Installed plugins retain their normal access, including the ability to make network requests.

---

## Markdown editions (llms)

In `_config.hexo-theme-doratiger.yml` at the site root, enable Markdown editions. The default is off.

```yaml
llms:
  enable: true
```

Run `hexo generate`. The site's `llms.txt` lists the editions by publication date, newest first. A directory-style URL such as `/posts/hello/` produces `/posts/hello/index.md`. A file-style `/posts/hello.html` produces `/posts/hello.md`. The generator uses the rendered post body and can retain HTML for complex structures.

Set `llms: false` in a post's front matter to omit it. `sitemap: false` controls the sitemap independently. The generator considers only posts visible in the current build and skips drafts, hidden posts, posts without a body, password-protected posts and posts matching an enabled tag encryption rule. A post with `canonical: false` is always omitted. When canonical URLs are enabled, posts that refer to another page as canonical are also omitted. Each target uses its own settings. A target with no eligible posts produces no `llms.txt`.

---

## Appendix

### Rebuilding after changes to build filters

If pages still show old content after you change a build filter under `scripts/filters/`, clear the cache and regenerate the site.

```bash
npx hexo clean && npx hexo generate
```

### Commit message format

See the [contributing guide in English](./CONTRIBUTING_en.md) or [中文贡献指南](./CONTRIBUTING.md).

### Appearance images

Set `sidebar.info.avatar_day` and `avatar_night` for appearance-specific avatars. An omitted variant falls back to `avatar`. Leaving both empty uses the same avatar in all modes. The images follow the theme's day, night and system appearance settings.

In page content, place two images with the classes `.appearance-image-day` and `.appearance-image-night` directly inside an `.appearance-image` container. Use the same dimensions and equivalent alt text for both. Add `.about-welcome` to the container for a centered welcome image on the About page with a maximum width of 240px.
