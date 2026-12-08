# 旧环境清理说明

新网站是**纯静态**的：

- 不需要 Node.js
- 不需要 Cloudflare Worker
- 不需要 D1 数据库
- 不需要 Pages
- 不需要域名
- 不需要 Wrangler

所以之前为了部署折腾的东西，都可以清理。

---

## 一、本地文件

### 已经帮你清理的

旧项目的 `frontend`、`worker`、`docs`、旧压缩包、依赖和临时文件已经移除。
现在只需要保留这个静态站文件夹。

### 你还需要检查的

1. **下载文件夹里的旧压缩包**
   - `minecraft-guild-site.zip` 之类的旧包可以删除
   - 留着也不影响，但容易和新版混淆

2. **桌面 / 下载里的旧项目文件夹**
   - 如果之前解压过 `C:\meiling-guild`，可以整个删除
   - 注意不要删到新的静态站文件夹

3. **Node.js 安装包**
   - 如果 `Downloads` 里有 `node-v...-x64.msi`，可以删除
   - 安装包删了不影响已经安装的 Node.js

---

## 二、Node.js 要不要卸载？

### 可以不卸载

Node.js 只是装在电脑上的开发工具，不会自己运行，也不会影响静态网站。
留着不会占太多空间，也不会导致安全问题。

### 想卸载也可以

Windows：

1. 打开 **设置**
2. **应用** → **已安装的应用**
3. 搜索 `Node.js`
4. 点击右边的三个点 → **卸载**
5. 按提示完成

卸载后这个静态网站仍然可以正常双击打开，因为它不需要 Node.js。

### 可选：清理残留缓存

以下文件夹是 npm / Wrangler 的缓存，可以删，也可以留着：

```text
C:\Users\你的用户名\AppData\Local\npm-cache
C:\Users\你的用户名\AppData\Roaming\npm
C:\Users\你的用户名\.wrangler
C:\Users\你的用户名\AppData\Roaming\.wrangler
```

> 不确定的话就别删。它们不是病毒，也不影响网站。
> 只有你以后还想用 Node / npm 时才建议保留。

---

## 三、Cloudflare 上的旧东西

这部分需要你登录 Cloudflare 手动点几下。

原因：删除 Worker / D1 需要登录你的 Cloudflare 账号，
我这边没有你的登录状态，也不应该代替你操作云端数据。

### 1. 删除旧 Worker

1. 打开 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 左侧进入 **Workers & Pages**
3. 找到：

   ```text
   minecraft-guild-api
   ```

4. 点击进入
5. **Settings**（设置）
6. 拉到最下面，点击 **Delete**（删除）
7. 按提示确认

### 2. 删除旧 D1 数据库

1. 左侧进入 **Storage & Databases** → **D1 SQL Database**
2. 找到：

   ```text
   minecraft-guild-db
   ```

3. 点击右边的菜单 / 进入设置
4. 点击 **Delete**
5. 按提示确认

> 建议先删 Worker，再删 D1，避免绑定关系提示错误。
> 删除后里面的测试账号和申请数据会一起消失，这是预期的，因为新站不再需要。

### 3. 如果创建过 Pages 项目

如果之前已经部署过 Pages，进入 **Workers & Pages**，
找到：

```text
meiling-guild
```

或：

```text
minecraft-guild
```

点击项目 → **Settings** → 拉到最下面 → **Delete**。

如果没创建过，就跳过这一步。

### 4. 如果创建过 API Token

如果你在登录 Wrangler 时创建过 API Token：

1. 右上角头像 → **My Profile**
2. **API Tokens**
3. 找到之前创建的 Token
4. 点击 **Delete / Revoke**

如果只用了设备码登录，没有创建 Token，可以跳过。

### 5. 自定义域名

如果你之前给 Worker 或 Pages 绑定过域名：

- 进入对应项目的 **Domains & Routes**
- 删除旧的自定义域名 / 路由

没有绑定过就跳过。

### 6. Cloudflare 账号本身

- 不删除账号也完全没有费用
- 如果这个账号只用来做这个网站，可以留着以后用
- 确认所有资源都删除后，也可以注销账号

---

## 四、浏览器里的东西

可选清理：

- 退出 Cloudflare 登录
- 清除浏览器里 `dash.cloudflare.com` 的 Cookie
- 关闭之前打开的 Cloudflare 标签页

不影响新网站。

---

## 五、清理后检查

- [ ] 旧项目文件夹已删除
- [ ] 旧压缩包已删除
- [ ] Cloudflare Worker 已删除
- [ ] Cloudflare D1 已删除
- [ ] 旧的 Pages 项目已删除（如果有）
- [ ] 旧的 API Token 已删除（如果创建过）
- [ ] Node.js 保留或卸载，自己决定
- [ ] 新静态站可以双击 `index.html` 打开

---

## 最后

新站不需要任何云端配置。

以后要发给他人的时候，直接把整个静态站文件夹压缩发过去，
对方解压后双击 `index.html` 就能看。
