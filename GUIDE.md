# 梅零月珏 · 小白修改教程

这本教程不需要你懂代码。
你只要会三件事：

1. 用记事本打开文件
2. 找到要改的文字
3. 改完按 `Ctrl + S` 保存，再刷新浏览器

---

## 0. 先记住两个原则

### 原则一：不要改变文件位置

网站必须保持这样的结构：

```text
index.html
assets/
├── css/style.css
├── js/app.js
├── images/
├── audio/
└── video/
```

不要单独把 `index.html` 拖到桌面，否则图片和音乐会全部失效。

### 原则二：改完必须保存

记事本改完按：

```text
Ctrl + S
```

然后回到浏览器按：

```text
Ctrl + F5
```

强制刷新。

---

## 1. 用什么软件改

推荐：

- Windows 自带记事本
- VS Code（免费，最好用）

不建议用 Word、WPS 直接改 HTML，容易把格式改坏。

用记事本打开 HTML 后，如果中文显示正常，直接改即可。
如果遇到乱码，用 VS Code 打开，并确认右下角编码是 **UTF-8**。

---

## 2. 文件都是干什么的

| 文件 | 作用 | 你什么时候改 |
| --- | --- | --- |
| `index.html` | 页面结构、文字、成员卡片、图片路径 | 改文字、换图、增减成员 |
| `assets/css/style.css` | 颜色、字体、大小、布局 | 改配色、字号、间距 |
| `assets/js/app.js` | 粒子、音乐、视频、复制、图片放大 | 开音乐、开视频 |
| `assets/images/` | 所有图片 | 换背景、建筑图、头像 |
| `assets/audio/` | 背景音乐 | 放 `bgm.mp3` |
| `assets/video/` | 宣传片 | 放 `guild-tour.mp4` |

**日常改文字、换图，只需要动 `index.html`。**

---

## 3. 改文字

用记事本打开 `index.html`，按 `Ctrl + F` 搜索你想改的内容。

### 3.1 公会大标题

搜索：

```html
<span>梅零月珏</span>
```

改成你的标题。

标题下面还有一行英文：

```html
<small>PLUM MOON JADE</small>
```

可以改成别的英文或直接删除这一行。

### 3.2 首页欢迎语

搜索：

```text
在月色与梅香之间
```

会看到：

```html
<p class="hero__lead reveal">
  在月色与梅香之间，我们慢慢建起一方庭院。<br>
  这里不只是一个服务器，更是一群愿意认真生活、认真建造的人。
</p>
```

把两行中文直接换成你自己的文案。

`<br>` 是换行，可以保留，也可以删除。

### 3.3 公会简介

搜索：

```text
梅零月珏是一个以
```

会看到一大段 `<p>...</p>`，直接改里面的中文。

标签 `<strong>` 包住的内容会显示为强调色：

```html
<strong>长期生存</strong>
```

不想强调可以删掉 `<strong>` 和 `</strong>`，保留文字。

### 3.4 三个特色卡片

搜索：

```text
庭院与建造
```

会看到：

```html
<h3>庭院与建造</h3>
<p>白墙黛瓦、梅影曲水……</p>
```

直接改 `<h3>` 和 `<p>` 里的文字。
另外两个卡片同理，搜索“红石与机巧”“雅集与同游”。

### 3.5 服务器介绍

搜索：

```text
梅零月珏使用 Java 版
```

这一段就是服务器介绍，直接改中文。

### 3.6 页脚

搜索：

```text
把月色，砌进庭院。
```

可以改成你的公会口号。

底部的年份会自动显示当前年份，不需要手动改。

---

## 4. 换首页大图

### 4.1 最简单的换法

1. 把你的图片改名为：

   ```text
   hero-bg.svg
   ```

   或者保留你的格式，比如 `hero-bg.jpg`。

2. 放到：

   ```text
   assets/images/
   ```

3. 如果文件名不是 `hero-bg.svg`，打开 `index.html`，搜索：

   ```html
   assets/images/hero-bg.svg
   ```

   改成：

   ```html
   assets/images/hero-bg.jpg
   ```

4. 保存并刷新。

### 4.2 建议尺寸

- 1920 × 1080 或更大
- 横图
- JPG / WebP / PNG 都可以
- 尽量控制在 1MB 以内

### 4.3 首页文字看不清怎么办

打开 `assets/css/style.css`，搜索：

```css
.hero__veil
```

里面有两段 `rgba(251, 247, 241, ...)`。
数字越大，白色遮罩越强，文字越清楚，背景越淡。
数字越小，背景越明显，文字可能越难读。

---

## 5. 换建筑大图

页面有 3 张建筑图。

### 5.1 找到图片位置

打开 `index.html`，搜索：

```text
gallery-1.svg
```

你会看到：

```html
<button ... data-lightbox="assets/images/gallery-1.svg" data-caption="主城 · 梅影庭">
  <img src="assets/images/gallery-1.svg" alt="梅影庭月下庭院占位图" loading="lazy">
```

一张图有 **两处路径**：

1. `data-lightbox="..."`：点击放大时显示的图
2. `<img src="...">`：页面上显示的缩略图

**两个都要改。**

### 5.2 换图步骤

1. 把新图片放进 `assets/images/`，比如 `my-build.jpg`
2. 把 `data-lightbox="assets/images/gallery-1.svg"` 改成 `.jpg` 路径
3. 把 `<img src="assets/images/gallery-1.svg">` 也改成 `.jpg` 路径
4. 保存、刷新

示例：

```html
<button ... data-lightbox="assets/images/my-build.jpg" data-caption="主城 · 我的建筑名">
  <img src="assets/images/my-build.jpg" alt="我的建筑" loading="lazy">
```

### 5.3 改标题

`data-caption` 和下面的 `<strong>` 都是图片标题。
两处一起改。

### 5.4 去掉“占位图”标签

搜索：

```text
占位图 · 替换
```

把整行 `<span class="asset-tag">...</span>` 删除即可。

---

## 6. 换成员头像

4 个头像文件：

```text
assets/images/avatar-1.svg
assets/images/avatar-2.svg
assets/images/avatar-3.svg
assets/images/avatar-4.svg
```

### 方法一：覆盖同名文件

把你的头像改名为 `avatar-1.svg` 等，直接覆盖。

> 覆盖时格式必须是 SVG。
> 如果你的头像是 PNG/JPG，用方法二。

### 方法二：用新文件名 + 改 HTML

1. 把头像放进 `assets/images/`，例如 `avatar-yuejue.png`
2. 打开 `index.html`，搜索：

   ```html
   assets/images/avatar-1.svg
   ```

3. 改成：

   ```html
   assets/images/avatar-yuejue.png
   ```

4. 保存、刷新

头像建议：

- 正方形，256 × 256 或 512 × 512
- MC 皮肤截图或方块风头像
- PNG/JPG/WebP 都可以

---

## 7. 增减成员卡片

这是最常用的操作。

### 7.1 找到成员区域

打开 `index.html`，搜索：

```text
成员卡片区
```

你会看到 4 个：

```html
<article class="member-card reveal"> ... </article>
```

### 7.2 新增一个成员

复制一整段：

```html
<article class="member-card reveal">
  <span class="member-card__index">05</span>
  <h3 class="member-card__name">NewMember</h3>
  <div class="member-avatar">
    <img src="assets/images/avatar-1.svg" alt="NewMember 的方块头像">
    <span class="member-avatar__shine" aria-hidden="true"></span>
  </div>
  <span class="member-card__role">成员</span>
  <p class="member-card__message">“这里是成员留言。”</p>
</article>
```

粘贴到第 4 个成员后面，然后改 5 个地方：

1. `05`：卡片序号
2. `NewMember`：成员名字
3. `avatar-1.svg`：头像文件名
4. `成员`：职位
5. `这里是成员留言。`：留言

新增成员后，还要改两处数字：

- 搜索 `04<small>位</small>`，把 `04` 改成实际人数（首屏统计）
- 搜索 `当前展示 4 位示例成员`，把 `4` 改成实际人数

### 7.3 删除一个成员

找到整个：

```html
<article class="member-card reveal"> ... </article>
```

从 `<article` 到 `</article>` 全部删除即可。

### 7.4 重要提醒

- 不要只复制一半标签。
- `<article>` 和 `</article>` 必须成对。
- 复制后图片路径要存在。
- 成员名字可以中文，也可以是游戏 ID。

---

## 8. 换视频

这次默认只放了视频封面，没有放视频文件。

### 8.1 放入视频

1. 把视频命名为：

   ```text
   guild-tour.mp4
   ```

2. 放到：

   ```text
   assets/video/guild-tour.mp4
   ```

3. 用记事本打开：

   ```text
   assets/js/app.js
   ```

4. 找到最上面：

   ```js
   const HAS_VIDEO = false;
   ```

5. 改成：

   ```js
   const HAS_VIDEO = true;
   ```

6. 保存，刷新页面，点击视频封面播放。

### 8.2 换视频路径

如果视频不叫 `guild-tour.mp4`，打开 `index.html`，搜索：

```html
assets/video/guild-tour.mp4
```

改成你的文件名。

### 8.3 换视频封面

封面是：

```text
assets/images/video-poster.svg
```

直接覆盖，或者改 `index.html` 里的 `poster="..."` 路径。

建议 1600 × 900，16:9。

### 8.4 视频格式

推荐 H.264 编码 MP4。
如果是 `.mov`，建议先转成 `.mp4`。

---

## 9. 加背景音乐

这次没有附带音乐文件。

### 9.1 放入音乐

1. 把音乐命名为：

   ```text
   bgm.mp3
   ```

2. 放到：

   ```text
   assets/audio/bgm.mp3
   ```

3. 用记事本打开：

   ```text
   assets/js/app.js
   ```

4. 找到最上面：

   ```js
   const HAS_AUDIO = false;
   ```

5. 改成：

   ```js
   const HAS_AUDIO = true;
   ```

6. 保存，刷新，点击右下角“音乐”按钮。

### 9.2 自动播放

`app.js` 顶部默认是：

```js
const AUTO_PLAY_MUSIC = true;
```

放入音乐并把 `HAS_AUDIO` 改成 `true` 后，页面会尝试自动播放。

但浏览器通常禁止网页自动播放有声音的音频，可能被拦截。
这是浏览器安全策略，不是网站坏了。
访客点击右下角音乐按钮仍然可以播放。

如果不想尝试自动播放，把 `AUTO_PLAY_MUSIC` 改成 `false`。

### 9.3 音量

打开 `assets/js/app.js`，搜索：

```js
audio.volume = 0.32;
```

`0.32` 是音量，范围 `0` 到 `1`。

### 9.4 音乐不响

检查：

- 文件名是不是 `bgm.mp3`
- 有没有把 `HAS_AUDIO` 改成 `true`
- 系统/浏览器是否静音
- 文件能不能用播放器正常打开

### 9.5 加动态歌词（LRC）

页面已经支持 LRC 动态歌词，不需要联网，也不读取外部接口。

#### 第一步：找到歌词位置

用记事本打开 `index.html`，搜索：

```text
id="lrcData"
```

会看到：

```html
<script type="text/plain" id="lrcData">
[00:00.00]梅零月珏 · 示例歌词
[00:06.00]把月色，轻轻放进庭院
...
</script>
```

#### 第二步：替换成你的 LRC

1. 用记事本打开你下载的 `.lrc` 文件
2. 全选，`Ctrl + C`
3. 回到 `index.html`
4. 把 `<script ...>` 和 `</script>` **中间的内容**全选替换
5. 保存，刷新

只替换中间，不要删掉 `<script>` 和 `</script>` 这两行。

如果粘贴后歌词是乱码，用 VS Code 或记事本把 `index.html` 另存为 **UTF-8** 编码。

#### 第三步：播放音乐

把 `bgm.mp3` 放好，并把 `HAS_AUDIO` 改成 `true`。
播放音乐后，歌词会在页面底部中央淡入。

#### 支持的格式

```text
[00:00.00]歌名
[00:12.34]第一句
[00:18.50]第二句
```

也支持：

```text
[00:12.34][00:18.50]重复的歌词
[offset:500]
[ti:歌名]
[ar:歌手]
```

没有时间标签的元数据会自动忽略。

#### 歌词效果说明

- 只在音乐播放时出现
- 暂停或结束后自动隐藏
- 位于底部中央，不拦截鼠标点击
- 当前一句较大，下一句更淡
- 每换一句有淡入、上浮、模糊消失的过渡

如果不想显示歌词，把 `index.html` 里 `id="lrcData"` 中间的内容清空即可。

---

## 10. 改服务器 IP、官网、QQ

这些内容都在 `index.html` 里。

### 服务器 IP

搜索：

```text
play.mlyj.example
```

会出现两次，**两处都改**：

1. 首屏右侧卡片
2. 服务器区块

### 官网

搜索：

```text
mlyj.example
```

改成你的官网地址文字。

官网只做展示和复制，不会跳转外部链接。

### QQ 群

搜索：

```text
123456789
```

改成你的群号。

### 联系 QQ

搜索：

```text
987654321
```

改成你的 QQ 号。

### 复制按钮

按钮会自动复制旁边显示的文字，不需要额外改按钮。

---

## 11. 改配色

打开 `assets/css/style.css`，最顶部有：

```css
:root {
  --bg: #faf7f1;
  --text: #2f3a39;
  --muted: #6b7974;

  --plum: #b65a70;
  --plum-deep: #94465a;
  --jade: #528f82;
  --jade-deep: #3f756c;
  --gold: #b98a4b;
}
```

常用变量：

| 变量 | 作用 |
| --- | --- |
| `--bg` | 页面底色 |
| `--surface` | 卡片底色 |
| `--text` | 主要文字颜色 |
| `--muted` | 次要文字颜色 |
| `--plum` | 梅红主色 |
| `--jade` | 青玉辅色 |
| `--gold` | 暖金点缀 |

### 想更粉

把 `--plum` 改成：

```css
--plum: #c05d77;
```

### 想更绿

把 `--jade` 改成：

```css
--jade: #3f8878;
```

### 想更暖

把 `--bg` 改成：

```css
--bg: #fbf5ea;
```

改完保存，刷新。

---

## 12. 改字体和字号

### 12.1 大标题字体

在 `style.css` 顶部：

```css
--font-display: "Songti SC", "Noto Serif SC", "STSong", "SimSun", Georgia, serif;
```

- 想更古典：保留宋体
- 想更现代：改成：

```css
--font-display: "Microsoft YaHei", "PingFang SC", sans-serif;
```

### 12.2 大标题大小

搜索：

```css
.hero__title > span
```

找到：

```css
font-size: clamp(4.3rem, 8.2vw, 7.8rem);
```

- 想更大：把 `7.8rem` 改成 `8.5rem`
- 想更小：把 `7.8rem` 改成 `7rem`

手机端另有一处：

```css
@media (max-width: 620px) { ... }
```

里的 `.hero__title > span`，如果只改电脑不改手机，手机可能还是原来的大小。

---

## 13. 改图片上的“占位图”标签

搜索所有：

```text
asset-tag
```

这些是提示你替换的小标签，替换完图片后可以删除：

```html
<span class="asset-tag">占位图 · 替换 gallery-1.svg</span>
```

不想显示就直接删掉整行。
服务卡片的提示文字也一样。

---

## 14. 浏览器直接打开会有限制吗

不会影响网站主体。

唯一需要注意的是：

- 浏览器可能限制本地文件的剪贴板权限，如果“复制”按钮没反应，手动选中号码复制即可。
- 浏览器可能禁止自动播放音乐，需要点击右下角按钮。

网站不会发送任何网络请求，不会上传文件。

---

## 15. 常见问题

### 图片不显示

检查：

1. 图片是不是放在 `assets/images/`
2. 文件名大小写是否一致（`Hero.jpg` 和 `hero.jpg` 不是同一个文件）
3. `index.html` 里的路径是否写错
4. 扩展名是否被系统隐藏成 `.jpg.jpg`

### 改完没变化

- 按 `Ctrl + F5` 强制刷新
- 确认改的是解压后的文件，不是压缩包里的文件
- 确认保存了

### 文字变乱码

用 VS Code 打开，右下角选择 **UTF-8**，重新保存。

### 音乐/视频没反应

- 检查文件是否在对应目录
- 检查 `HAS_AUDIO` / `HAS_VIDEO` 是否改成了 `true`
- 检查文件名和扩展名

### 页面动效不动

- 你可能在系统里开启了“减少动态效果”，这是正常的无障碍行为
- 或者浏览器禁用了 JavaScript，内容仍然可以正常看

### 复制没反应

在本地文件模式下，有些浏览器不允许网页访问剪贴板。
手动选中文字复制即可。

---

## 16. 最后

所有内容都可以改，但请保留：

- `assets/css/style.css` 的引入
- `assets/js/app.js` 的引入
- 各个 `class` 名称
- `<article>`、`<section>` 等标签的成对结构

实在改坏了，把原压缩包重新解压一次即可，所有文件都在里面。
