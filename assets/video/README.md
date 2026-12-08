# 宣传片使用说明

这个目录用来放公会宣传片。

## 放视频

1. 把视频命名为：

   ```text
   guild-tour.mp4
   ```

2. 放到当前目录：

   ```text
   assets/video/guild-tour.mp4
   ```

3. 用记事本或 VS Code 打开：

   ```text
   assets/js/app.js
   ```

4. 在最上面找到：

   ```js
   const HAS_VIDEO = false;
   ```

   改成：

   ```js
   const HAS_VIDEO = true;
   ```

5. 保存，双击 `index.html`，点击视频封面上的播放按钮。

## 视频封面

视频未播放时显示的是：

```text
assets/images/video-poster.svg
```

你可以把封面替换成自己的截图，建议 1600 × 900（16:9）。
替换时可以直接覆盖同名文件，也可以修改 `index.html` 中 `poster` 的路径。

## 注意

- 推荐 H.264 编码的 MP4。
- 建议 1080P、30 秒至 3 分钟、20MB 以内。
- 视频默认不预加载，不影响首页速度。
- 请使用你有权使用的视频，不要引用外部视频链接。
