@AGENTS.md

# Image Tang Studio 官网

**Domain:** imagetangstudio.com（计划：Cloudflare 注册，DNS only CNAME 指向 Vercel）—— **待购买，购买后更新此行**
**Repo:** TODO（推到 GitHub 后填）
**Stack:** Next.js 16.2.12 · Tailwind v4 · TypeScript · Vercel（main 分支自动部署）

结构和技术栈照搬自同用户的另一个项目 `isa-wang`（个人站，isawang.co）。

---

## 页面结构

```
Navbar          # 固定顶部，滚动后变色；链接：About / Services
Hero            # 全屏背景图 + 标题
PhotoAccent     # 全宽照片条（height="md"），暗角渐变
About           # 关于板块
PhotoAccent     # 全宽照片条（height="sm"），暗角渐变
Services        # 服务/内容板块（3 个占位分类）
Footer          # 页脚
```

## 项目结构

```
src/
  app/
    globals.css   # Tailwind v4 @theme 配置、grain、字体变量（与 isa-wang 相同 token）
    layout.tsx     # 根布局，metadata 在此改；SITE_URL 常量待域名购买后更新
    page.tsx       # 首页组件排列
  components/
    Navbar.tsx
    Hero.tsx
    PhotoAccent.tsx  # 可复用的全宽照片条组件
    About.tsx
    Services.tsx     # 对应 isa-wang 的 Achievements，内容类型不同，改名
    Footer.tsx

public/photos/   # 真实素材放这里，替换组件里的 picsum 占位图
```

## 待填内容（标了 TODO 的地方）

- `layout.tsx`：公司简介 description、SITE_URL（域名购买后）
- `Hero.tsx`：行业/定位标签、tagline
- `About.tsx`：公司介绍正文、Founded/Location 等统计占位
- `Services.tsx`：3 个服务分类的真实标题和条目
- `Footer.tsx`：联系方式
- `public/photos/`：Logo、Hero 背景图、About 头图等真实素材

## 操作流程

### 本地开发
```bash
npm_config_cache=/tmp/npm-cache npm run dev     # http://localhost:3000
npm_config_cache=/tmp/npm-cache npm run build   # 构建检查
```
> `npm_config_cache=/tmp/npm-cache` 是必须的 workaround（`~/.npm` 由 root 拥有）

### 部署准备（域名购买后）
1. Cloudflare：Domain Registration 购买 `imagetangstudio.com`
2. 在 Cloudflare DNS 加两条 CNAME（`@` 和 `www`），**DNS only**（不开代理）指向 Vercel
3. 推到 GitHub（`git remote add origin ...` + `git push`）
4. Vercel 导入该仓库，绑定自定义域名
5. 之后 `git push origin main` 自动部署

### 图片压缩
```bash
# JPEG/PNG → JPEG，最长边 1200px，85% 质量
sips -Z 1200 --setProperty format jpeg --setProperty formatOptions 85 input.jpg --out public/photos/output.jpg

# PNG logo 保留透明度（仅缩放）
sips -Z 600 input.png --out public/photos/output.png
```
