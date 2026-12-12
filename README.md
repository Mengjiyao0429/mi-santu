# 寻梦丝路 · 甘肃旅游导览

围绕青甘大环线做的一个静态导览页面，使用原生 HTML、CSS、JavaScript 编写。

## 页面内容

- **热门目的地**：八处人气地点，点击卡片加入行程；评分统一标注为大众点评评分。
- **甘肃景点查询**：关键词搜索，按 14 个市州及对应区县逐级筛选，景区等级筛选。
- **我的旅游预算**：天数、人数、出行档次、交通方式可调；支持自行添加预算项；未选景点且未添加预算项时，不显示合计行。
- **美景预览**：22 张大图，图片下方有说明；点击打开详情，可跳转到对应景点条目或下载图片。

## 目录结构

```
index.html      页面结构
styles.css      样式
app.js          数据、筛选、行程与预算逻辑
assets/images/  实景图片
```

## 本地运行

直接打开 `index.html`，或在项目目录执行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 图片引用

图片可用相对路径 `assets/images/xxx.jpg`，也可用仓库的 Raw 链接：

```
https://raw.githubusercontent.com/Mengjiyao0429/mi-santu/main/assets/images/xxx.jpg
```
