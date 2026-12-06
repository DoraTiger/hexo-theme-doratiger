# Hexo Theme DoraTiger 配置文档

[简体中文](./CONFIG.md) | [English](./CONFIG_en.md)

主题设置写入博客根目录的 `_config.hexo-theme-doratiger.yml`。下文单独标明了应写入 Hexo 站点配置 `_config.yml` 或单篇文章 Front Matter 的字段。主题默认值见仓库的 [`_config.yml`](../_config.yml)。

同一个字段在多处填写时，依次读取主题默认值、旧版 `source/_data/doratiger_config.yml`、博客根目录的 `_config.hexo-theme-doratiger.yml` 和站点 `_config.yml` 中的 `theme_config`。通过多目标命令指定目标时，该目标文件的 `theme` 最后覆盖公共设置。

## 配置初始化（themeinit）

1. 配置示例

    ```bash
    hexo themeinit
    hexo themeinit --legacy
    ```

2. 配置项说明

    - Hexo 5 及以上运行 `hexo themeinit`，会把主题默认配置复制到博客根目录的 `_config.hexo-theme-doratiger.yml`。
    - `--legacy`（`-l`）同时生成 `source/_data/doratiger_config.yml`。Hexo 5 以前的版本默认只生成该兼容文件，添加 `--legacy` 后也生成根目录文件。
    - 已存在的文件会跳过。`--force`（`-f`）会用主题模板覆盖已有配置。

3. 配置建议

    - 新站点直接使用根目录 `_config.hexo-theme-doratiger.yml`。
    - 仅在需要兼容历史项目时再启用 `--legacy`。

---

## 第一部分：主题基本功能

### 全局配置

1. 配置示例

    ```yaml
    global:
      hello: true
      favicon: /images/favicon_default.png
      avatar: /images/avatar_default.png
    ```

2. 配置项说明

    - `hello` 控制 Hexo 完成首次生成时打印的终端欢迎信息。
    - `favicon`：浏览器标签页图标路径。
    - `avatar`：默认头像路径。

3. 配置建议

    - `favicon`、`avatar` 建议放在 `source/images/` 下，填写逻辑站内路径（如 `/images/avatar.png`）。主题会通过 Hexo `url_for` 解析，站点部署到子路径时无需改写为 `/blog/images/...`。

---

### 侧边栏

1. 配置示例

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
          - { text: "站点名", url: "https://example.com" }
    ```

2. 配置项说明

    - `info.enable` 控制头像、作者名、简介和文章数量。省略或保留 YAML 空值时，`info.user` 和 `info.description` 分别取 Hexo 的 `author` 和 `description`，`info.avatar` 取 `global.avatar`。`avatar_day` 和 `avatar_night` 可分别覆盖日间和夜间头像，未指定的一侧沿用通用头像。
    - `social.enable` 和 `friendlink.enable` 分别控制社交链接和友链，独立于 `info.enable`。
    - `toc.enable` 控制文章目录，`toc.number` 控制编号，`toc.depth` 控制最深的标题层级。文章可用 `toc_depth` 单独指定深度，或用 `toc_number: true` 开启编号。
    - `social.item` 和 `friendlink.item` 都是链接列表，每项填写显示文字 `text` 和目的地址 `url`。

3. 配置建议

    - `toc.depth` 建议 `2-3`，便于在桌面侧栏浏览目录。
    - 社交链接保持 `3-6` 个更利于视觉平衡。

---

### 导航栏

1. 配置示例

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

2. 配置项说明

    - `menu` 按列表顺序展示导航项。
    - `menu[].key` 读取 `languages/*.yml` 中的 `<key>.menu` 翻译。
    - `menu[].url`：导航目标。首页、归档、分类和标签可以省略此项，自动使用 Hexo 配置的目录；其他菜单项需要填写链接。
    - `time.enable`：右上角时间显示开关。

3. 配置建议

    - 常用内置 key：`home`、`archives`、`categories`、`tags`、`about`、`terms`、`privacy`、`redirect`、`page404`。
    - 自定义 key 时同步补充语言包翻译。

---

### 页脚

1. 配置示例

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

2. 配置项说明

    - `since.enable` 显示起始年份 `since.year`、当前年份和作者。
    - `beian.miit` 控制工信部备案。设置 `enable: true`、备案号 `text` 和查询链接 `link` 后显示。
    - `beian.mps` 使用同样的 `enable`、`text` 和 `link`，另可设置图标 `icon`。两个法定备案的 `text` 默认为空，社区记录的 `items` 默认为空列表。上例给出了填写方式。
    - `community_records`：可选的社区或娱乐性质记录，不替代法定备案。`items` 按配置顺序输出；每项包含 `name`、`text`、`url`，并可选 `icon`。空间收窄时，靠后的社区记录先隐藏，法定备案优先保留。

3. 配置建议

    - `icon` 可填写站内路径或完整的 HTTPS 地址。把图标放在博客的 `source/images/` 下，例如 `/images/community-records/moe-icp.png`。站点部署在子目录时，Hexo 会为站内路径加上 `root`。备案图标按比例显示在 `1rem` 的方框内。

---

### 首页

1. 配置示例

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

2. 配置项说明

    - 首页优先显示文章已有的摘要（例如 `<!-- more -->` 前的内容）。没有摘要时，`auto_excerpt.enable` 开启后从正文取纯文本，关闭后显示完整正文。
    - `auto_excerpt.length` 只限制自动截取的字符数，默认 200。
    - `post_meta.date`、`update`、`categories`、`tags` 和 `excerpt` 分别控制发布日期、更新日期、分类、标签和摘要。关闭 `home.post_meta.excerpt` 会隐藏预览正文。

3. 配置建议

    - 在 Hexo 站点配置的 `index_generator` 中设置 `path`、`per_page`、`order_by`、`pagination_dir` 或 `layout`，分别调整首页路径、每页文章数、排序、分页路径或布局。置顶文章始终排在前面。

---

### 文章页

1. 配置示例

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

2. 配置项说明

    - `post_meta.date`、`update`、`categories` 和 `tags` 控制文章标题下方的发布日期、更新日期、分类和标签。配置模板保留了 `post.post_meta.excerpt`，当前详情页模板直接展示正文，没有独立摘要区。
    - `highlight.enable` 开启代码高亮及代码块工具栏。`type` 默认选用 `highlight.js`，`line_number` 和 `copy` 分别控制主题生成的行号和复制按钮。
    - `copyright.enable` 控制许可证声明，`license` 和 `link` 指定名称与地址。文章页仍展示作者和原文链接。

3. 配置建议

    - 作者名优先取文章 Front Matter 的 `author`，再取 Hexo 的 `author`。作者邮箱优先取文章的 `email`，再取 `post.copyright.email`。

---

#### 代码复制（post.highlight.copy）

1. 配置示例

    ```yaml
    post:
      highlight:
        copy: true
    ```

2. 配置项说明

    - `copy`：是否显示代码复制按钮。

3. 配置建议

    - 浏览器优先使用 `navigator.clipboard`，受限场景会回退到 `document.execCommand("copy")`。

---

#### AI 辅助声明（post_extend.ai_declaration）

主题默认配置：

```yaml
post_extend:
  ai_declaration:
    enable: true
```

仅在文章 Front Matter 提供有效工具名称时显示；无需修改已有文章。设为 `false` 可全站关闭。

```yaml
ai:
  tools:
    - name: ChatGPT
      provider: OpenAI
      model: 你实际使用的模型名称
  usage:
    - 资料整理
    - 文字润色
  note: 工具协助整理了文末的参考资料。
```

- `tools` 列出使用的工具，每项必填 `name`，可选 `provider` 和 `model`。`usage` 列出参与环节，`note` 可补充具体用途。
- 文章顶部的链接显示工具名称，多于一个时显示数量。点击可跳到文末，在作者、原文链接和版权信息下查看完整声明。关闭版权许可说明后，声明仍会显示。
- 首页预览省略声明。单篇文章可省略 `ai` 或设置 `ai: false`。界面标签跟随站点语言，各字段按作者填写的原文显示。
- AI 声明属于公开元数据；即使正文加密也会显示，请勿在其中填写保密信息。

#### 阅读时间（post_extend.reading_time）

1. 配置示例

    ```yaml
    post_extend:
      reading_time:
        enable: true
        wpm: 300
    ```

2. 配置项说明

    - `enable`：是否显示字数与预计阅读时长。
    - `wpm`：每分钟阅读字数。

3. 配置建议

    - 计数时去除渲染后正文的 HTML 标签和空白，按剩余字符数除以 `wpm`。英文也按字符计数。预计时长向上取整，最少 1 分钟。

---

#### 文章二维码（post_extend.qrcode）

1. 配置示例

    ```yaml
    post_extend:
      qrcode:
        enable: true
        size: 120
        tip: "" # 留空使用当前语言的内置文案
    ```

2. 配置项说明

    - `enable`：开启文章二维码。
    - `size`：二维码尺寸（像素）。
    - `tip`：二维码下方提示文案；留空时使用当前语言的内置文案。

3. 配置建议

    - `position` 已废弃，不再生效。
    - 视口宽度不超过 767px 时隐藏扫码阅读二维码。桌面端的二维码指向文章永久链接。

---

#### 赞赏功能（post_extend.sponsor）

1. 配置示例

    ```yaml
    post_extend:
      sponsor:
        enable: false
        tip: "" # 留空使用当前语言的内置文案
        alipay: "/images/alipay.jpg"
        wechat: "/images/wechat.jpg"
    ```

2. 配置项说明

    - `enable`：是否显示赞赏按钮。
    - `tip`：赞赏面板提示文案；留空时使用当前语言的内置文案。
    - `alipay`：支付宝收款码路径。
    - `wechat`：微信收款码路径。

3. 配置建议

    - 路径填写逻辑站内路径（如 `/images/alipay.jpg`）；主题会通过 Hexo `url_for` 适配站点根路径或子路径部署。
    - 图片建议放在博客 `source/images/` 目录。
    - 任一字段留空时，对应二维码不渲染。
    - 默认二维码仅用于演示，请替换为自己的收款码。

---

### 归档页

1. 配置示例

    ```yaml
    archive:
    ```

2. 配置项说明

    - 主题 `archive` 下没有子配置。归档目录和分页分别由 Hexo 站点配置的 `archive_dir` 与归档生成器配置控制。

3. 配置建议

    - 归档展示优先通过文章发布时间与分类规划来优化信息结构。

---

### 分类页

1. 配置示例

    ```yaml
    category:
      enable: true
    ```

2. 配置项说明

    - `category.enable` 控制主题生成的分类总览。总览路径跟随 Hexo 的 `category_dir`，单个分类的归档由 Hexo 的分类生成器管理。

3. 配置建议

    - 关闭总览后，按需从 `header.menu` 移除对应导航项。

---

### 标签页

1. 配置示例

    ```yaml
    tag:
      enable: true
    ```

2. 配置项说明

    - `tag.enable` 控制主题生成的标签总览。总览路径跟随 Hexo 的 `tag_dir`，单个标签的归档由 Hexo 的标签生成器管理。

3. 配置建议

    - 关闭总览后，按需从 `header.menu` 移除对应导航项。多个标签共用同一种拼写，便于读者查找。

---

### 关于页

1. 配置示例

    ```yaml
    about:
      enable: true
    ```

2. 配置项说明

    - `about.enable` 控制主题的 `about/` 生成器。Hexo 自己仍会渲染已有的源页面。

3. 配置建议

    - 运行 `hexo new page about` 创建 `source/about/index.md`。主题优先取 Front Matter 标有 `type: about` 的页面，否则读取常规的 `about/index.md`。可指定 `layout: about`，并用 `comments: false` 关闭该页的评论。

---

### 服务条款页（terms）

1. 配置示例

    ```yaml
    terms:
      enable: true
      title: "" # 留空使用当前语言的页面标题
      license: ""
      extra_content: ""
    ```

2. 配置项说明

    - `enable`：是否启用服务条款页。
    - `title` 可覆盖本页标题，留空时使用当前语言的内置标题。正文使用当前语言。
    - `license`：留空时使用 `post.copyright.license` 和 `post.copyright.link`。如果单独填写另一种许可证，条款页显示该名称。
    - `extra_content`：额外条款内容，支持 HTML。

3. 配置建议

    - 联系邮箱沿用 `post.copyright.email`。启用隐私政策页时，条款页会附上链接。

---

### 隐私政策页（privacy）

1. 配置示例

    ```yaml
    privacy:
      enable: true
      title: "" # 留空使用当前语言的页面标题
      extra_content: ""
    ```

2. 配置项说明

    - `enable`：是否启用隐私政策页。
    - `title` 可覆盖本页标题，留空时使用当前语言的内置标题。正文使用当前语言。
    - `extra_content`：额外内容，支持 HTML。

3. 配置建议

    - 使用统计、评论、第三方资源时建议补充数据处理声明。

---

### 外链重定向页（redirect）

1. 配置示例

    ```yaml
    redirect:
      enable: true
      source: "" # 留空使用 Hexo 的 config.title
      method: "exclude"   # include | exclude
      include:
      exclude:
    ```

2. 配置项说明

    - `enable`：是否启用外链跳转确认页。
    - `source`：提示页来源文案；留空时使用 Hexo 的 `config.title`。
    - `method`：重定向策略（`include` 或 `exclude`）。
    - `include`：仅在 `method=include` 时生效，命中列表才重定向。
    - `exclude`：仅在 `method=exclude` 时生效，命中列表不重定向。
    - 域名规则支持“精确匹配 + 子域名匹配”，例如配置 `example.com` 可匹配 `www.example.com`。

3. 配置建议

    - 若使用 `exclude`，建议将常用外部白名单域名放入 `exclude`（如代码托管、文档站）。
    - 若使用 `include`，请显式填写需要跳转确认的目标域名列表；留空时不会触发重定向。
    - 构建产物保留外链原始地址。浏览器在点击正文或首页摘要中匹配的 HTTP(S) 链接时打开确认页；站内链接直接打开。

---

### 404 页面（page404）

1. 配置示例

    ```yaml
    page404:
      enable: true
      redirect_delay: 5000
    ```

2. 配置项说明

    - `enable`：是否生成 404 页面。
    - `redirect_delay` 控制倒计时回到首页的延迟（毫秒），默认 5000。

3. 配置建议

    - 静态站点 404 生效依赖托管平台或 Web Server 规则。
    - Nginx 参考：

    ```nginx
    error_page 404 /404.html;
    location = /404.html {
        root /path/to/hexo/public;
        internal;
    }
    ```

---

### 样式

1. 配置示例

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

2. 配置项说明

    - `appearance`：初始外观策略。`night` 为默认星空，`day` 为日照配色，`system` 跟随浏览器的系统配色偏好；页头月/日按钮可在浏览器本地覆盖此初始选择，不会改写主题配置。
    - `accent`、`accent_secondary`：主强调色与次强调色，分别用于主操作/当前状态和链接/辅助定位。日间会基于配置色自动加深，避免浅色背景上的对比度不足；自定义配色仍需检查昼夜两种效果。
    - `typography.font_size`：基础字号。
    - `layout.content_width` 是首页和文章内容区的基础宽度上限。桌面布局还会为日月背景留出空间，视口达到 1600px 和 2560px 时使用相应的宽屏宽度。
    - `layout.sidebar_width` 控制桌面侧栏宽度。视口低于 1280px 时隐藏侧栏。顶部导航单独判断，在视口不超过 767px 时切换为全屏菜单。

3. 配置建议

    - `font_size` 常用区间为 `14px-18px`。
    - 长文站点可从 `42rem` 到 `50rem` 之间选取基础内容宽度。
    - 按钮、卡片和代码块共用主题配色。

---

### 资源管理

1. 配置示例

    ```yaml
    resource:
      enable_cdn: false
    ```

2. 配置项说明

    - `enable_cdn`：全局 CDN 开关。

3. 配置建议

    - 功能资源按功能是否开启及所选类型加载。搜索使用 `resource.algolia`，统计使用 `resource.busuanzi`，评论使用 `resource.gitment`、`resource.valine` 或 `resource.twikoo`。评论资源仅在实际挂载评论的页面加载。
    - 高亮默认使用 `resource.highlight.js`（`highlight.js` 是一个包含点号的键）。模板还保留 `prism.js` 的路径，但未列为受支持的替代方案。旧配置 `resource.hbe` 不参与主题自建的文章加密。
    - 每项的 `enable_cdn` 留空时继承全局配置，`true` 选择 `cdn`，`false` 选择 `local`。`busuanzi` 默认选用 CDN，模板只提供其在线脚本。
    - 每项可按需填写 `local.css`、`local.js`、`cdn.css`、`cdn.js` 路径列表。本地路径经过 `url_for` 解析，CDN 使用所填地址。`script` 可选，用于随资源输出内联初始化代码。使用博客自己的覆盖配置调整路径和版本。完整默认资源表见 [主题配置模板](../_config.yml)。

| `resource` 下的资源名 | 默认模板中的资源字段 |
| --- | --- |
| `busuanzi` | `cdn.js` |
| `highlight.js`, `prism.js` | `local.css`, `local.js`, `cdn.css`, `cdn.js`, `script` |
| `gitment`, `algolia` | `local.css`, `local.js`, `cdn.css`, `cdn.js` |
| `twikoo`, `valine`, `hbe` | `local.js`, `cdn.js` |

---

### 第三方资源

1. 配置示例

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

2. 配置项说明

    - `thirdparty` 中的资源会加载到所有页面，默认包含图标字体 `font_awesome` 和公式排版 `mathjax`。`thirdparty.<name>.enable_cdn` 的继承方式与 `resource` 相同。
    - `local`：本地资源列表。
    - `cdn` 给出 CDN 上的 `css` 和 `js` 路径列表。每项也支持 `script` 内联初始化。

3. 配置建议

    - 国内网络场景建议优先本地或可达性更好的 CDN。
    - 若只替换某一类资源，优先改该资源的 `enable_cdn`，避免影响全站。

---

### 多语言

1. 配置示例

    ```yaml
    # Hexo 根配置 _config.yml
    language: zh-Hans
    ```

2. 配置项说明

    - 语言包目录：`languages/`。
    - 已内置：`zh-Hans`、`zh-Hant`、`en`。

3. 配置建议

    - 自定义文案优先在语言包中维护，避免写死在模板里。

---

## 第二部分：主题扩展功能（功能性）

### 文章置顶

1. 配置示例

    ```markdown
    ---
    sticky: 100
    ---
    ```

2. 配置项说明

    - `sticky`：置顶权重，数值越大，文章在首页的位置越靠前。同一权重沿用 Hexo 的首页排序。

3. 配置建议

    - 建议按 `10/50/100` 分档，便于长期维护。

---

### 文章加密（encrypt）

1. 配置示例

    ```yaml
    encrypt:
      enable: true
      abstract: "" # 留空使用当前语言的内置文案
      message: ""
      wrong_pass_message: ""
      tags:
        # - name: "private"
        #   password: "shared-password"
    ```

2. 配置项说明

    - `enable`：默认关闭。开启后，构建时用 AES-256-GCM 加密正文，读者在浏览器中输入密码解密。
    - `abstract` / `message`：加密提示文案；留空时使用当前语言的内置文案。
    - `wrong_pass_message`：密码错误提示文案；留空时使用当前语言的内置文案。
    - `tags`：按标签批量加密规则。

3. 配置建议

    - 单篇文章可在 Front Matter 中设置 `password`，优先于标签密码。命中多个标签时取第一条匹配规则。单篇的 `abstract` 和 `message` 也可覆盖主题提示。
    - 加密内容建议在 HTTPS 下使用。
    - 设置密码或被标签规则加密的文章默认从本地搜索和 Algolia 中排除。显式填写 `search: true` 时只发布标题、链接等公开元数据。
    - 旧配置中的 `encrypt.theme` 与 `encrypt.wrong_hash_message` 会被保留以兼容历史配置，但当前自建加密流程不会读取它们。

---

### 搜索（search）

1. 配置示例

    ```yaml
    search:
      enable: true
      type: "algolia"   # algolia | local
    ```

2. 配置项说明

    - `enable`：默认关闭。启用后顶栏出现搜索入口。
    - `type`：默认使用 `algolia`。选 `local` 时由 Hexo 在构建时生成索引。

3. 配置建议

    - 中小站点优先 `local`，低维护成本。
    - 大规模内容与多条件检索优先 `algolia`。

---

#### Algolia 搜索

1. 配置示例

    ```yaml
    search:
      algolia:
        app_id: "YOUR_APP_ID"
        api_key: "" # 索引写入密钥也可由环境变量提供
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
          empty: "" # 留空使用当前语言的内置文案
          placeholder: ""
    ```

2. 配置项说明

    - `app_id` 是应用 ID，`index_name` 是索引名。`api_key` 供 CLI 写入索引；`search_key` 是公开给浏览器的只读搜索密钥。前端不会用 `api_key` 补齐空的 `search_key`。
    - 对应的环境变量为 `ALGOLIA_APP_ID`、`ALGOLIA_INDEX_NAME`、`ALGOLIA_API_KEY` 和 `ALGOLIA_SEARCH_KEY`，均优先于主题配置。工作流密钥可以自定义名称，但需要映射到对应环境变量。
    - `fields`：普通文章可以写入索引的字段。密码文章即使显式允许搜索，索引也只包含公开元数据。
    - `hit`：前端搜索 UI 文案与分页；`empty`、`placeholder` 留空时使用当前语言的内置文案。

3. 配置建议

    - 在博客根目录运行 `npm install algoliasearch`，供索引命令和 `--dry-run` 使用。浏览器端需要应用 ID、索引名和只读搜索密钥。
    - `hexo algolia --dry-run` 从当前源文件读取文章并预览记录。`hexo algolia` 会更新远端索引。默认先清空远端索引再重建。`--clean false` 保留旧记录，文章改名、移走、删除或改为不收录后，应完整重建一次。收录范围遵循 Hexo 的定时发布设置和文章的 `search` 开关。保留 `fields` 中的 `title` 和 `permalink` 可供前端显示可点击的搜索结果。

---

#### 本地搜索

1. 配置示例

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
          placeholder: "" # 留空使用当前语言的内置文案
          empty: ""
    ```

2. 配置项说明

    - `hits.per_page`：一次搜索最多显示的结果数。本地搜索使用单个结果列表。
    - `path`：索引文件路径，默认 `search.json`。填写列表时取第一项。
    - `field`：索引文章（`post`）、源页面（`page`）或两者，结果按网址去重。
    - `field_merge_strategy`：数组策略（`merge` 或 `replace`）。
    - `content`：是否索引正文，默认关闭。即使关闭，普通条目仍有最多 200 个字符的摘要。
    - `content_max_length`：每个普通条目的正文字符数上限，默认 5000，仅在 `content: true` 时生效。
    - `hit`：前端搜索 UI 文案。

3. 配置建议

    - 在 Front Matter 中排除单篇文章：

    ```markdown
    ---
    search: false
    ---
    ```

    要让有密码的文章可以按标题找到，可在该文章的 Front Matter 中单独设置 `search: true`。正文和摘要不会进入索引。

---

#### Local 搜索合并差异

`search.local.field_merge_strategy` 默认使用 `merge`。如果博客的主题 YAML 和站点 `theme_config` 同时填写 `field`，Hexo 按下标合并两个列表。要只收录文章，可在高优先级配置中写 `field_merge_strategy: replace` 和 `field: [post]`。在多目标配置中，目标的 `field` 列表会整体替换公共设置。

---

### 正文图片 CDN（cdn_image）

此功能默认关闭，目前仅支持七牛 Kodo。它上传已发布文章正文引用的本地图片，保留原文件格式；不会修改 Markdown 源文件，也不会扫描 `public/`、页面 front-matter、主题资源或外部 URL。

1. 配置示例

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

2. 配置项说明

    - `public_base_url` 是图片对外访问的 HTTP(S) 地址。`qiniu.bucket` 填写存储空间名，`qiniu.region` 填写该空间的区域代号。
    - `key_prefix` 默认为 `images`；本地逻辑路径保持不变，例如正文通过 `/images/a.png` 引用的文件 `source/images/a.png` 会上传为 `images/images/a.png`。
    - 凭据也可通过 `QINIU_AccessKey` 与 `QINIU_SecretKey` 环境变量提供，也支持大写别名 `QINIU_ACCESS_KEY` 与 `QINIU_SECRET_KEY`。同一密钥先取混合大小写名称，再取大写别名，最后读取配置文件。不要将含凭据的主站配置提交到公开仓库。
    - 本地回退默认关闭。设置 `cdn_image.fallback.enable: true` 后，主题会为已改写的图片保留本地候选路径，并按需注入一个浏览器端监听器。CDN 图片加载失败时，它只回退一次到随站点发布的本地图片；未启用时不添加此脚本或任何回退属性。

3. 使用命令

    在 Hexo 根目录执行：

    ```bash
    hexo cdn sync
    hexo cdn check
    hexo cdn prune
    ```

    填好桶、区域和凭据并开启功能后，运行 `hexo cdn sync` 将文章引用的新增或变更图片上传到七牛。文件摘要和对象键相同的图片会跳过。之后运行 `hexo generate` 时，主题按 manifest 将正文图片地址换为 CDN 地址。

    `manifest_path` 默认为 `plugins/cdn_image/.hexo-cdn-image-manifest.json`。相对路径从 Hexo 根目录解析，也可填写绝对路径。在 CI 中复用上传记录时，下一次构建需要能读到这份文件。宿主仓库自行管理 Git 忽略与提交规则。

    `check` 在本地核对正文资源与 manifest。`prune` 默认列出已无文章引用的受管对象。`hexo cdn prune --apply --yes` 删除清单中的对象。

    关闭 Hexo 的 `future` 时，尚未到发布日期的文章图片不参与同步。清理若因网络或存储服务中断，可以重新执行同一条命令，已经删除的对象会跳过。

---

### 统计（statistics）

1. 配置示例

    ```yaml
    statistics:
      enable: true
      type: "counter"   # busuanzi | counter
    ```

2. 配置项说明

    - `enable`：统计默认关闭。
    - `type`：默认 `counter`；选 `busuanzi` 使用第三方统计服务。

3. 配置建议

    - 生产环境优先 `counter`，避免第三方统计不稳定。

---

#### busuanzi

1. 配置示例

    ```yaml
    statistics:
      busuanzi:
        pv: true
        uv: true
    ```

2. 配置项说明

    - `pv`：在文章页显示本页访问量，其余页面显示全站访问量。
    - `uv`：在非文章页面显示全站独立访客数。两个开关默认都开启。

3. 配置建议

    - busuanzi 在部分网络环境下可用性不稳定。

---

#### counter（自建）

1. 配置示例

    ```yaml
    statistics:
      counter:
        api: ""
        uv: true
    ```

2. 配置项说明

    - `api`：计数 API 地址。留空或接口不可用时，页脚会标注“本浏览器”。此时 PV 统计当前浏览器的访问次数，UV 只计当前浏览器这一位访客。
    - `uv`：选择页脚显示的指标。默认 `true` 显示 UV，设为 `false` 显示 PV。文章页还会显示该文章的同一指标。

3. 配置建议

    - API 请求会携带页面路径与访客标识：`GET /count?page=<path>&uid=<visitor-id>`。其中 `/count` 是示例接口地址。服务端可在 JSON 中返回 `site_pv`、`site_uv`、`page_pv` 和 `page_uv`，页面按选定的指标取值。

---

### 评论（comment）

1. 配置示例

    ```yaml
    comment:
      enable: true
      type: "twikoo"   # gitment | valine | twikoo
    ```

2. 配置项说明

    - `enable`：评论默认关闭。启用后可在文章及关于页显示，页面 Front Matter 中设置 `comments: false` 可单独关闭。
    - `type`：评论平台，默认 `twikoo`。三种平台只加载当前选中的一种。

3. 配置建议

    - 配置填写位置：博客根目录 `_config.hexo-theme-doratiger.yml`。
    - 有评论区的页面才会加载对应平台。库文件在 `resource.gitment`、`resource.valine` 或 `resource.twikoo` 下配置。单项 `enable_cdn` 为 `false` 时使用本地资源，留空时继承全局设置。
    - 将评论服务的参数填写在所选平台的配置项下。

---

#### Gitment（GitHub Issues）

1. 配置示例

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

2. 配置项说明

    - `owner`：评论仓库所属账号。
    - `repo`：评论仓库名。
    - `client_id` / `client_secret`：GitHub OAuth 凭据。

3. 配置建议

    - Gitment 官方客户端要求在浏览器中传入两项 OAuth 参数。启用 Gitment 的评论页会公开 `client_secret`，即使主题配置保存在私有仓库也是如此。[Gitment 官方示例](https://github.com/imsun/gitment#3-render-gitment)

---

#### Valine（LeanCloud）

1. 配置示例

    ```yaml
    comment:
      enable: true
      type: "valine"
      valine:
        appId: "LeanCloud AppID"
        appKey: "LeanCloud AppKey"
        placeholder: "Leave a comment"
    ```

2. 配置项说明

    - `appId`：LeanCloud 应用 ID。
    - `appKey`：LeanCloud 应用 Key。
    - `placeholder`：输入框占位提示。

3. 配置建议

    - 若评论不显示，先检查 LeanCloud 应用域名与安全策略设置。

---

#### Twikoo（自部署 / 云函数）

1. 配置示例

    ```yaml
    comment:
      enable: true
      type: "twikoo"
      twikoo:
        envId: "https://comments.example.com"
    ```

2. 配置项说明

    - `envId`：Twikoo 初始化参数（环境 ID 或服务地址）。

3. 配置建议

    - 评论不显示时，检查 `comment.enable`、页面的 `comments` 开关、`comment.type` 和 `resource.twikoo` 指定的资源地址。

---

### 页面标题与描述

页面描述优先使用 Front Matter 的 `description`。未填写时，条款页和隐私页先用当前语言的简介；其他页面从摘要或正文提取最多 160 个字符，再回退到站点描述或页面标题。行内代码保留，独立代码块、脚本和样式跳过。分类、标签等内置页面使用当前语言的标题，分页标题带页码。

### 规范网址（canonical）

在 Hexo 根目录的主题主配置 `_config.hexo-theme-doratiger.yml` 中设置：

```yaml
canonical:
  enable: true
  base_url: ""  # 留空跟随 Hexo url/root，例如 https://primary.example.com/blog
```

- 默认自引用；`base_url` 可指定首选站点及子目录，仅接受 HTTP/HTTPS，不允许凭据、查询参数或片段。`enable: false` 关闭标签与规范地址筛选，sitemap 恢复当前站点地址。
- 映射替换整个部署前缀，保留页面相对路径，例如镜像 `/overseas/post/` 对应主站 `/blog/post/`，不叠加前缀。两端需保持相同路由，路径不同的文章需显式覆盖。
- 首页、文章、源页面、分类、标签、归档及其分页各自指向对应页面。自动生成的网址会去掉结尾的 `index.html`、查询参数和片段，对中文路径编码，并按 `pretty_urls.trailing_html` 处理其他 `.html` 路由。
- 404、外链中转页和未发布文章不输出标签。静态文件及 `layout: false` 页面不经过主题 head，不自动注入。
- 在 Front Matter 中用 `canonical: "https://original.example.com/article/"` 指定完整地址，或用 `canonical: false` 关闭该页的标签。显式地址保留查询参数、去掉片段。出现 `CANONICAL_CONFIG` 时，检查地址格式。
- 文章 JSON-LD 的 `mainEntityOfPage` 跟随 canonical，关闭时使用当前页面地址；`og:url`、导航、搜索、评论、二维码和版权链接保留当前部署域名。
- 普通构建与 multi 共用逻辑。公共主题配置的首选站点由子配置继承；目标若需自引用，可设置 `theme.canonical.base_url: ""`，不需要修改 multi。

canonical 是首选收录信号，不保证搜索引擎最终选择。不要同时启用其他 canonical/sitemap 插件；不要用 `Disallow: /` 或 `noindex` 阻挡镜像抓取。修改后执行 `hexo clean && hexo generate`，部署时移除旧产物，避免旧 sitemap 残留。

参考：[Google canonical 指南](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)、[Hexo URL helpers](https://hexo.io/docs/helpers#full-url-for)。

---

### Robots（robots）

```yaml
robots:
  enable: true
  disallow:
    - /admin/
    - /api/
    - /tmp/
```

- `enable`：启用 robots.txt 生成。
- `disallow`：每个列表项生成一条 `Disallow`。默认列表如上，主题按合并后的列表输出，不会因跨域 canonical 自动禁止镜像抓取。
- `Sitemap` 仅声明本主题计划生成的文件，与 `sitemap.format` 一致；关闭 sitemap 或没有有效条目时不声明，地址跟随当前部署的 `url/root`。

---

### Sitemap（sitemap）

1. 配置示例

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

2. 配置项说明

    - `enable`：开启站点地图生成。
    - `format`：输出格式。
    - `changefreq`：文章在 XML 中的更新频率，默认 `weekly`。可选 `always`、`hourly`、`daily`、`weekly`、`monthly`、`yearly` 或 `never`。首页固定为 `daily`，独立页面为 `monthly`，分类、标签和归档入口为 `weekly`。
    - `priority`：各类页面在 XML 中的优先级，取 0.0 至 1.0。

3. 配置建议

    - Front Matter 使用 `sitemap: false` 可排除文章或页面，但不关闭其 canonical。
    - canonical 开启时只列出自引用的规范 URL；同站别名、跨域镜像和 `canonical: false` 页面不列入。没有有效条目时不生成空文件；镜像若有显式自引用的独有页面，仍可生成只含这些页面的 sitemap。
    - XML 和 TXT 列出相同的网址，包括首页、文章、源页面、分类、标签及启用的归档入口。列表的后续分页省略。网址使用 Hexo 的子目录和 pretty URL 设置。

---

## 多目标构建、预览与发布（multi_deploy）

在博客根目录的 `_config.hexo-theme-doratiger.yml` 中设置 `multi_deploy.enable: true` 即可使用多目标命令，默认关闭。目标构建和发布需要系统 Git，本地预览需要博客安装 `hexo-server`。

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

主题主配置负责管理整个 multi 功能：`enable`、运行目录、清理策略、环境变量摘要，以及 `targets` 下的目标名称、子配置路径和全部 `publish` 参数（仓库、分支、Pages、提交身份与认证）。这些都写在 Hexo 根目录的 `_config.hexo-theme-doratiger.yml` 中；主题仓库的 `_config.yml` 只是默认配置模板。

`targets` 默认是空对象。启用后至少要配置一个目标，示例中的 `cn` 和 `global` 都需要相应的子配置文件。一条命令同时选择的目标不能发布到同一仓库的同一分支。

每个目标通过 `config` 关联一个子配置文件，子配置只负责个性化覆盖，顶层仅允许 `site` 和 `theme`。不要把 `multi_deploy` 或 `publish` 放进子配置，也不能在子配置的 `theme` 中重新定义 `multi_deploy`。例如 Hexo 根目录的 `doratiger_config.cn.yml`：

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

子配置继承未填写的字段。例如海外站点沿用公共域名和文章，只开启已配置的评论组件，填写 `theme.comment.enable: true` 即可。

- `config`：一个 YAML 文件路径，相对 Hexo 根目录；只允许 `site`、`theme` 顶层对象。禁止放在 source、主题 source 或多目标运行目录中，避免私有配置被当作静态资源公开。普通构建不扫描目标文件。
- `site`：覆盖公共 `_config.yml` 的站点字段。保留字段为 `theme_config`、`theme`、`deploy`、`source_dir`、`public_dir`、`code_dir`、`i18n_dir`，即使值与公共配置相同也不能在这里重复填写。将主题差异写入 `theme`。合并后的站点配置须关闭 `render_drafts`。
- `theme` 覆盖公共主题配置及站点的 `theme_config`。嵌套对象逐项合并，目标数组整体替换公共数组。`multi_deploy` 始终写在公共主题配置里。
- 目标名称：使用小写字母开头，可含小写字母、数字、`_`、`-`，最长 48 个字符；`input` 是内部快照保留名称，不可作为目标。
- Git 发布会请求 `blob:none` 过滤，避免下载将被新产物替换的旧文件。自管 Git 服务可在目标裸仓库启用 `uploadpack.allowFilter=true`；未启用过滤的服务仍可发布，但会下载旧文件对象。
- `work_dir`：默认 `<Hexo 根目录>/plugins/multi_deploy`，保存输入副本、产物、记录和发布缓存。该目录必须位于 Hexo 根目录内，可按需加入宿主仓库的 `.gitignore`。不可与 source、主题、public、scripts、scaffolds、node_modules 或 `.git` 目录重叠，避免运行数据被再次收进构建输入。
- `fingerprint_env`：影响渲染的环境变量名称列表；仅计入摘要，不保存变量明文。未声明的环境或实时远程数据不保证可复现。
- `publish`：仅用于开发预览或目标 Algolia 索引的目标可省略；构建/发布目标需配置，仅 `type: git`，`repo` 与 `branch` 必填；支持本地仓库的绝对路径、SSH、HTTPS，不允许 URL 内嵌凭据。不修改全局 Git 配置。
- `publish.message`：可选非空单行提交说明，默认 `Publish <目标名>`；内部 `Doratiger-Target` 与 `Doratiger-Artifact` trailer 始终追加，不支持模板表达式。
- `publish.name` / `publish.email`：可分别配置，覆盖该目标的作者与提交者姓名/邮箱；未提供的字段继承博客仓库 Git 配置或 `GIT_AUTHOR_*`、`GIT_COMMITTER_*` 环境变量。提交身份与认证账号无关。
- `publish.token`：可选，仅限 HTTPS，必须写成环境变量引用（例如 `"$BLOG_GIT_TOKEN"`），不接受令牌明文。变量须由 shell/CI 注入，token 值中不得有空格或控制字符。命令不自动加载 `.env`。生成和 dry-run 不要求变量存在；实际发布前检查变量非空。令牌轮换无需重建（除非将该变量加入 `fingerprint_env`）。需要支持 `--config-env` 的系统 Git（2.31+）。
- `publish.username`：配合 token 的 HTTP Basic 认证用户名，默认 `git`，按托管平台要求填写；例如平台可能要求账户名、`oauth2` 或 `x-access-token`。令牌作为密码。未配置 token 时沿用系统 SSH agent/凭据助手。
- 使用令牌时填写最终仓库 URL，Git 会拒绝 HTTP 重定向。只在受信任的构建环境中提供令牌，插件和同一账号下的其他进程可能读取环境变量。

```bash
hexo multi-generate cn --dry-run
hexo multi-generate --all
hexo multi-push cn
hexo multi-push cn --force
hexo multi-deploy --all
```

选择一个目标名或使用 `--all`。`multi-generate` 生成本地产物，`multi-push` 发布目标的最新产物。若产物缺失或过期，先重新构建。`multi-deploy` 依次构建和发布，指定 `--all` 时会先构建全部目标。用 `--dry-run` 预览操作，草稿请用普通 Hexo 命令预览。

发布前校验输入摘要及每个产物文件。文章、主题、目标配置或产物变更后，需要重新生成。重复 push 相同产物不新增提交；重复构建是否产生相同内容取决于插件是否使用时间、随机数或外部服务。

### GitHub Pages 产物适配

要将目标发布到 GitHub Pages，在主题主配置的 `multi_deploy.targets.<目标名>.publish` 下开启 `pages.enable`。

```yaml
publish:
  type: git
  repo: git@github.com:example/blog-pages.git
  branch: pages
  pages:
    enable: true
    cname: www.example.com
```

`pages.enable` 默认 `false`。开启后构建产物包含 `.nojekyll`，无需给自动生成的标记配置 Hexo `include`。`cname` 可省略；填写时只能是域名（国际化域名使用 Punycode），不能包含协议、端口、路径、通配符或 IP 地址，不根据站点 `url` 推导。省略时不自动生成 CNAME，也不删除源文件正常输出的 CNAME。关闭适配同样不会删除用户自己提供的文件。

已有源文件或其他生成器输出的 `CNAME` 与配置一致则复用（忽略首尾空白和大小写），不一致以 `MULTI_PAGES_CONFLICT` 拒绝构建，不覆盖本地源文件。非法配置以 `MULTI_PAGES_CONFIG` 提示，支持简中、繁中及英文。

`multi-generate` 和 `multi-deploy` 会生成 Pages 所需的文件。可用 `multi-server --static` 查看该产物。另请在 GitHub 设置发布来源和自定义域名，并配置 DNS 和 HTTPS。

### 独立页面与静态文件

多目标构建会处理 `source/` 下的文章、页面和静态文件。站点构建目录及主题根目录的 `public/`、`db.json` 不属于内容。即使设置 `include`，`.env`、`.env.*`、`.git`、`.worktrees`、`.deploy_git`、`node_modules` 和 `.multi-context.json` 也会排除。

独立 HTML 小工具或静态站点可使用 Hexo 原生 `skip_render`，将文件原样输出，不套用主题布局：

```yaml
# 公共 _config.yml；路径相对 source
skip_render:
  - "tools/**"
include:
  - ".nojekyll"
exclude:
  - "tools/private/**"
```

例如 `source/tools/demo/index.html` 对应站点下的 `/tools/demo/`，子路径部署时加上目标的 `root`。也可将这些参数写到目标文件的 `site` 下；数组整体替换公共规则，需列出所有希望保留的项。普通隐藏文件由 Hexo 的 `include` 控制，资源排除由 `exclude` / `ignore` 控制；无需另外开启主题静态文件开关。不要把含密钥的配置当作公开 JSON 数据。

`include` 决定文件是否进入构建产物，不覆盖 HTTP 服务器的访问规则。例如 `.nojekyll` 会进入产物，但原生 `hexo server --static` 默认不提供点文件的 HTTP 访问；它作为部署标记仍可正常使用。

### 本地目标预览

```bash
hexo multi-server cn --port 4003
hexo multi-server global --port 4004
hexo multi-generate global
hexo multi-server global --static --port 4005
```

`multi-server` 使用所选目标的配置，无需 Git 发布凭据。每次预览一个目标，要同时比较多个站点，可在不同终端指定不同的端口。

- 默认开发预览会监听文章、静态文件、主题和配置。保存修改后等待服务重启，再刷新浏览器。
- `--static` 预览最近一次构建的产物。若产物缺失、过期或校验失败，先运行 `hexo multi-generate <目标名>`。要查看新产物，重新启动静态预览。两种预览都会加载 Hexo 插件。
- `--port` / `-p` 默认 4000，可选 1–65535。端口已占用时请换一个端口。
- `--ip` / `-i` 接受 IPv4 地址，默认 `127.0.0.1`。需要从手机访问时，可用 `--ip 0.0.0.0` 监听局域网，并限制能访问该端口的设备。
- 禁止 `--draft`、`--config`、`--output`、`--force` 等改变本命令边界的参数；开发模式也不渲染草稿。环境变量由启动进程提供，修改 shell 环境或依赖安装后应重启命令。
- 配置出错、切换主题或更换工作目录后，需重新启动预览。
- 用 Ctrl+C 或 SIGTERM 结束预览并清理本次会话。异常退出后，系统临时目录中可能保留含配置副本的 `doratiger-multi-preview-*`。手动删除前，先按 `owner.json` 中的主机和 PID 确认进程已退出。

本地预览会连接目标配置的评论和统计服务。要试发评论或测试访问量，请在预览目标中填写测试服务的地址。

### 发布安全及恢复

使用专用静态产物分支。目标分支不存在时创建；普通 push 要求已存在分支带有匹配的 `Doratiger-Target` 提交 trailer，否则以 `MULTI_OWNERSHIP` 拒绝接管。归属标识防止误操作，不替代 Git 权限控制。

发布保留获取到的远端历史，移除已不在产物中的旧页面，默认普通推送，不修改宿主源码仓库。普通 `.deploy_git` 不被复用。远端拒绝或非快进返回 `MULTI_GIT`；检查凭据和远端变更后重新执行对应目标。若远端已收到产物，重试会比较实际 tree，不重复创建提交。

`multi-push --force` 可对单个目标或 `--all` 强制推送，并接管已有分支。它执行 `git push --force`，可能覆盖他人的新提交。只对专用发布分支使用。接管会写入归属标识，即使产物与远端内容相同。远端的分支保护规则仍然有效。

多目标串行，失败即停，已经推送的目标不自动回滚。输出中会列出各目标所处阶段。整个运行目录有排他锁；遇到 `MULTI_LOCK`，先检查 `plugins/multi_deploy/lock` 中记录的进程与主机，使用自定义 `work_dir` 时检查对应目录的 `lock`，确认进程结束后再手工移除该锁，不直接清理活跃构建。

构建副本和历史运行目录会保留用于检查，可能占用较多空间；使用下面的清理命令处理。不要把整个运行目录作为静态网站发布。

### 本地发布记录与清理

如果 `multi-generate`、`multi-push` 或 `multi-deploy` 报 `MULTI_GIT_MISSING`，请安装 Git 或设置 `PATH`，运行 `git --version` 确认可用。`multi-generate` 也需要 Git 来检查发布分支名称。

排查 Git 错误时，可在 `multi-generate`、`multi-push` 或 `multi-deploy` 后加 `--debug`，例如 `hexo multi-push cn --debug`。查看 `[multi-debug]` 行中的 Git 操作、退出码、耗时和错误类别，可以区分身份验证、网络、超时和远端规则拒绝等问题。

```bash
hexo multi-history cn
hexo multi-history --all --limit 10
hexo multi-history --all --json --silent

hexo multi-clean cn                  # 默认仅预览
hexo multi-clean --all --dry-run     # 显式预览
hexo multi-clean cn --apply --yes    # 实际删除
hexo multi-clean --all --apply --yes
```

`multi-history` 按时间从新到旧显示所选目标在 `<work_dir>/history/` 中的本地记录。`--limit` 默认显示合计 20 条。脚本读取时使用 `--json --silent` 获取 JSON 并关闭 Hexo 启动日志。

发布记录由 `multi-push` / `multi-deploy` 在取得工作目录锁后自动创建，记录目标、操作、时间、分支、force、产物标识、提交 SHA（取得时）、阶段及脱敏错误码。配置/身份/认证预检或锁获取失败发生在运行建立前，不新增记录；`generate` 和 `--dry-run` 不新增发布记录。

结果包括 `published`（已发布）、`unchanged`（内容相同）、`failed`（失败）、`skipped`（前一个目标失败后跳过）和 `unconfirmed`（结果待确认）。若发布中断或远端响应丢失，记录可能为 `unconfirmed`。此时请对照记录中的提交 SHA 和远端分支，确认提交是否已经推送。

`cleanup.keep_builds` 和 `cleanup.keep_records` 都必须为正整数，默认分别为 3 和 20，按目标独立计算，**仅执行清理时生效，不自动删除**。最新指针引用的产物始终保留，即使它不在最近 N 次构建中；因此实际保留数可能略多。发布记录与产物独立保留，历史记录存在不保证对应产物仍在本地。

`multi-clean` 显示保留原因、待删除路径和预计释放字节数。实际删除必须同时使用 `--apply --yes`，不能与 `--dry-run` 同用，不支持 `--force`。清理对象为旧构建、未完成的构建副本、已结束的 Git 临时目录和超额记录；共享输入只有全部目标都不再引用时才删除。单目标清理保留其他目标数据；`--all` 指当前配置的全部目标，已从配置移除的目标数据不会被当作当前目标删除。

预览和删除都拒绝已有运行锁；删除复用构建/发布的同一把锁。发现路径越界、异常符号链接、无法识别的运行结构或归属不明时拒绝清理，不修改源码、远端仓库或最新产物指针。删除的旧副本及记录不进入回收站；完整构建可重新生成，但已删除记录无法由此恢复。

遇到无法识别的目录时，先查看其中的文件。例如 Git 初始化中断后，临时目录可能缺少 `.git/config`，需要人工确认归属后再清理。

要在临时 CI 环境中保留发布记录，可把 `<work_dir>/history/` 存为工作流附件，或使用持久化的工作目录。

### CDN、搜索与第三方插件

使用正文图片 CDN 时，在构建之前运行 `hexo cdn sync`。各目标使用与其桶、域名和对象键前缀匹配的 manifest。

本地搜索索引及 Sitemap 随各目标构建。Algolia 远端索引需显式更新：

```bash
hexo algolia --target github --dry-run
hexo algolia --target github
hexo algolia --target github --clean false
hexo algolia --all --dry-run
hexo algolia --all
```

用 `--target` 按一个目标的 `site` 和 `theme` 设置建立索引。只做索引的目标可以省略 `publish`。要先看索引名、站点网址和待写入的记录，加上 `--dry-run`。省略目标选项时，`hexo algolia` 使用公共配置，直接读取当前文章。

`--all` 按 `multi_deploy.targets` 的配置顺序处理所有已启用 Algolia 的目标。`--dry-run` 和 `--clean false` 对每个目标都生效。遇错会停止，已经更新的索引会保留。若写入中断，重试前先检查对应的远端索引。

为使用不同域名的目标分别设置 `theme.search.algolia.index_name`。若出现 `MULTI_ALGOLIA_ENV`，检查环境变量 `ALGOLIA_INDEX_NAME`，取消设置或改成与目标配置相同的值。

索引根据文章源文件的相对路径生成 `objectID`。启用 `--clean false` 后，同一路径的文章会覆盖旧记录。升级自旧版记录 ID，或移动、重命名、删除文章及将文章改为加密或排除搜索后，请按默认方式完整重建索引，以清除旧记录。

source、主题、宿主 scripts 和配置复制到独立目录，复用已安装 npm 依赖；不复制整个宿主仓库或 `.env`。额外依赖宿主任意文件的插件需单独评估。隔离目录不是安全沙箱：已有第三方插件仍为受信任代码，其主动联网不在此功能的拦截范围内。

---

## Markdown 阅读版（llms）

在博客根目录的 `_config.hexo-theme-doratiger.yml` 中开启导出，默认关闭。

```yaml
llms:
  enable: true
```

运行 `hexo generate` 后，站点根目录的 `llms.txt` 按发布日期从新到旧列出阅读版链接。目录式链接 `/posts/hello/` 对应 `/posts/hello/index.md`，文件式链接 `/posts/hello.html` 对应 `/posts/hello.md`。导出使用 Hexo 渲染后的正文，复杂结构可保留为 HTML。

要排除单篇文章，在其 Front Matter 中设置 `llms: false`。`sitemap: false` 仅控制站点地图。导出只遍历当前构建可见的文章，跳过草稿、隐藏文章、无正文的文章、有密码的文章和启用标签加密后匹配规则的文章。单篇 `canonical: false` 始终排除导出；启用 canonical 时，规范网址指向其他页面的文章也会跳过。多目标构建按各目标的配置执行，如果没有可导出的文章，该目标不生成 `llms.txt`。

---

## 附录

### 构建缓存说明

修改 `scripts/filters/*` 后若页面仍显示旧内容，可清理缓存并重新生成站点。

```bash
npx hexo clean && npx hexo generate
```

---

### Commit Message 规范

详见 [贡献指南](./CONTRIBUTING.md)（中文）| [Contributing](./CONTRIBUTING_en.md)（English）。

### 日夜图片 / Appearance images

`sidebar.info.avatar_day` 与 `avatar_night` 可分别指定日夜头像，未配置的一侧回退到原有 `avatar`。两项都留空时保留单图行为。切换复用主题的日／夜／跟随系统状态。

正文可以使用 `.appearance-image` 容器，将 `.appearance-image-day`、`.appearance-image-night` 两张图片作为直接子元素；请提供相同尺寸和替代文本。关于页迎宾图可附加 `.about-welcome`，最大宽度为 240px。
