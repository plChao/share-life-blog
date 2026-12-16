# 濂的分享欲｜森林智慧生活誌

一點知識，一份智慧，一種溫暖。讓分享，成為生活的風景。

Hugo + [Blowfish](https://blowfish.page/) 主題(git submodule,鎖在和 pea-apcs-blog 相同的 commit。Hugo 會印出版本相容性的 WARN,可以忽略,兩個網站都是這樣建置)。

## 本機預覽

```bash
./run.sh          # http://localhost:1570/ ,含草稿
./run.sh prod     # 用正式設定建置後預覽
```

第一次 clone 後要初始化主題:`git submodule update --init --recursive`(`run.sh` 會自動做)。

## 主題與文章

右上角選單只有「首頁／文章／關於濂」。文章都放在 `content/posts/`,三個主題用 tag 區分,在文章頁(`/posts/`)上方可以篩選;首頁的主題卡片會連到 `/posts/?tag=主題`,直接篩好。

| 主題 | tag |
| --- | --- |
| 佛法生活智慧 | `佛法生活智慧` |
| 生活隨想 | `生活隨想` |
| 生活設計 | `生活設計` |

寫新文章:

```bash
hugo new content posts/<文章網址>/index.md
```

front matter 的 `tags` 第一個放主題名稱(要和上表一字不差),後面可以再加其他 tag,例如 `tags: ["生活設計", "居家科技", "網路"]`。
新增主題:在 `data/categories.yaml` 加一筆(tag、說明、圖示),首頁卡片和文章頁篩選就會出現。

文章資料夾裡放 `feature.jpg`(或檔名含 feature / cover / thumbnail 的圖)就會當作縮圖和文章頂部大圖,建議寬度 1200px 以上。
`draft: true` 的文章只在 `./run.sh` 預覽看得到,改成 `false` 才會發布。
嵌入 YouTube 影片:在文章裡寫 `{{< youtube 影片ID >}}`(影片ID 是網址 `watch?v=` 後面那串)。

關於頁在 `content/about/index.md`。

### 首頁好句卡片

首頁右側的卡片會從「好句收錄」文章(`content/posts/good-quotes/index.md`)隨機挑一句,可以按「換一句」,按「看解釋」會跳到文章裡那一句的解釋。
句子都寫在那篇文章 front matter 的 `quotes`(id、title、text、source、explain,選填 related),文章本文用 `{{% quote-list %}}` 自動排出來,新增一句只要加一筆。
這篇文章不是草稿;如果刪掉它,卡片會改顯示 `content/_index.md` 的 `quote`(「在生活中，尋找智慧……— 濂」)。

## 版面在哪裡改

| 想改的地方 | 檔案 |
| --- | --- |
| 品牌色 | `assets/css/schemes/forest.css` |
| 首頁、卡片、字體等樣式 | `assets/css/custom.css` |
| 首頁結構 | `layouts/index.html` |
| 首頁標語、濂的話、首頁簡介 | `content/_index.md` |
| 頁首(logo、副標) | `layouts/partials/header/basic.html` |
| 主題小圖示 | `layouts/partials/forest/icon.html` |
| 好句卡片 | `layouts/index.html`、`assets/js/quote-card.js`、`layouts/shortcodes/quote-list.html` |
| 文章頁(主題篩選) | `layouts/posts/list.html`、`assets/js/post-filter.js` |

首頁 hero 背景是 `assets/img/hero-forest.png`(禪意山林與蓮花溪流),換圖直接覆蓋這個檔案;畫面裁切位置在 `custom.css` 的 `.fh-hero-bg` `object-position`。logo 是從設計稿「濂的分享欲：森林智慧生活誌」裁出來的(設計稿已從 repo 移除,要找可以翻 git 歷史)。

## 部署

網站放在 GitHub Pages:<https://plchao.github.io/share-life-blog/>。
推到 `main` 就會由 `.github/workflows/deploy.yml` 自動建置並部署,在 repo 的 Actions 頁可以看進度。
workflow 會用 GitHub Pages 的網址當 `baseURL`;`config/_default/hugo.toml` 的 `baseURL` 也設成同一個網址。
