# GitHub Pages 个人学术主页

郭嘉梁的个人学术主页。网站从仓库根目录发布，默认显示英文。顶部导航右侧可切换中英文，网址加上 `?lang=zh` 可直接访问中文版本。

本站沿用参考主页的原版样式表、图标和页面结构。原版模板与资源保存在 `assets/`，本站的少量预览样式放在 `style.css`。[参考主页](https://dongguanting.github.io/) · [源码与 MIT 许可](https://github.com/dongguanting/dongguanting.github.io)

界面图标使用 Font Awesome Free 5.5.0 的本地文件，图标许可为 CC BY 4.0。机构标识用于标注教育或实习经历。[Font Awesome 图标与许可](https://github.com/FortAwesome/Font-Awesome/tree/5.5.0) · [天津大学校徽资料](https://en.wikipedia.org/wiki/File:TJU_logo.png)

## 更新个人资料

编辑 [profile.js](profile.js) 来更新公开资料。中英文可以分别填写，以 `{ zh: "中文", en: "English" }` 表示。只填一种语言时，另一个视图会显示已填写的内容。

- `name`、`role` 和 `affiliation` 用于侧栏。`bio` 用于学术背景段，可按顺序填写文字和 `{ label, url }` 链接。`internshipBio` 用于实习经历段。
- `photo` 填头像的相对路径，例如 `./assets/portrait.jpg`。把照片放到对应目录即可。
- `links` 可填写公开邮箱、GitHub、Google Scholar 等主页链接。`wechatId` 生成可复制的微信入口，`wechat` 可填写公开二维码图片链接。简历可以指向仓库里的 PDF，例如 `./assets/cv.pdf`。
- `publications`、`reports` 和 `morePublications` 支持 `authors`、`year`、`paper`、`code`、`project`、`citations` 等字段。技术报告可用 `image` 和 `imageAlt` 添加配图，代表论文使用通栏文字版式。
- `education` 和 `experience` 各条目可用 `logo: { src, alt, width }` 添加机构标志，`width` 以 em 为单位。导师或实习导师可填入 `advisor` 或 `mentor`。
- `showPending` 打开时，预览显示完整框架，方便填补缺项。发布时可以将它改成 `false`，页面会隐藏空栏目和待填写入口。
- `hiddenSections` 可指定暂时隐藏的栏目，正文和导航会同步更新。
- 在 `visitors` 中填写地图图片后，页脚会显示访客地图。

导师信息参考 [天津大学贺瑞芳教授主页](https://cic.tju.edu.cn/faculty/heruifang/index.html)、[科研团队](https://cic.tju.edu.cn/kxyj/kytd.htm) 和 [科研基地](https://cic.tju.edu.cn/kxyj/kyjd.htm)。

## 在本地预览

双击打开 `index.html`。如果要测试可分享的中文网址，在项目目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，然后访问 `http://127.0.0.1:8000/?lang=zh`。

## 发布到 GitHub Pages

1. 在 GitHub 账号 `ResDream` 下创建名为 `ResDream.github.io` 的仓库。
2. 把本站文件提交到仓库的默认分支，保留仓库根目录的 `index.html` 和 `.nojekyll`。
3. 打开仓库的 **Settings → Pages**，将来源设为 **Deploy from a branch**，选择默认分支与 `/ (root)` 后保存。
4. GitHub Pages 构建成功后，访问 `https://resdream.github.io/`。

详细说明见 [GitHub Pages 快速入门](https://docs.github.com/zh/pages/quickstart)。
