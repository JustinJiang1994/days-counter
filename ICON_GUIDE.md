# 图标更换指南

## 方法一：使用改进的生成脚本（推荐）

我已经改进了 `generate_icons.py` 脚本，现在会生成带日历图标的更好看的图标。运行：

```bash
python3 generate_icons.py
```

这会生成三个尺寸的图标：
- `icons/icon16.png` (16x16)
- `icons/icon48.png` (48x48)
- `icons/icon128.png` (128x128)

## 方法二：使用设计工具创建图标

### 使用 Figma、Sketch 或 Photoshop

1. 创建 128x128 像素的画布
2. 设计你的图标（建议使用日历、日期相关的元素）
3. 导出为 PNG 格式
4. 使用图片编辑工具或在线工具调整到三个尺寸：
   - 16x16 像素
   - 48x48 像素
   - 128x128 像素
5. 将文件保存到 `icons/` 目录，替换现有文件

### 使用在线图标生成器

推荐网站：
- [Favicon Generator](https://www.favicon-generator.org/)
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [Canva](https://www.canva.com/) - 设计图标

## 方法三：使用 macOS 的图标工具

### 使用 sips 命令调整现有图片

如果你有一张喜欢的图片，可以使用 macOS 的 `sips` 命令调整大小：

```bash
# 将 your_image.png 调整为 16x16
sips -z 16 16 your_image.png --out icons/icon16.png

# 调整为 48x48
sips -z 48 48 your_image.png --out icons/icon48.png

# 调整为 128x128
sips -z 128 128 your_image.png --out icons/icon128.png
```

### 使用 ImageMagick（如果已安装）

```bash
# 安装 ImageMagick（如果未安装）
brew install imagemagick

# 调整图片大小
convert your_image.png -resize 16x16 icons/icon16.png
convert your_image.png -resize 48x48 icons/icon48.png
convert your_image.png -resize 128x128 icons/icon128.png
```

## 方法四：使用 AI 生成图标

可以使用 AI 工具生成图标：
- [Midjourney](https://www.midjourney.com/)
- [DALL-E](https://openai.com/dall-e-2)
- [Stable Diffusion](https://stability.ai/)

提示词示例：
- "A modern calendar icon, blue gradient background, minimalist design, 128x128 pixels"
- "Date calculator icon, clean design, blue theme, flat style"

## 图标设计建议

### 颜色方案
- 主色：蓝色系（#4285f4, #357ae8）
- 辅助色：白色、浅灰色
- 建议使用与插件主题色一致的配色

### 设计元素
- 日历图标
- 日期数字
- 时钟或时间相关元素
- 计算器元素
- 简洁的几何图形

### 技术要求
- 格式：PNG（支持透明背景）
- 尺寸：严格按照 16x16, 48x48, 128x128
- 背景：建议使用透明或纯色背景
- 清晰度：确保在小尺寸（16x16）下也能清晰识别

## 更换图标后的步骤

1. 将新图标文件保存到 `icons/` 目录，替换现有文件
2. 确保文件名正确：
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`
3. 在 Chrome 中重新加载插件：
   - 打开 `chrome://extensions/`
   - 找到你的插件
   - 点击刷新按钮 🔄
4. 如果图标没有更新，尝试：
   - 完全关闭 Chrome 后重新打开
   - 或者卸载插件后重新加载

## 测试图标

更换图标后，检查以下位置：
- 浏览器工具栏的插件图标
- 扩展管理页面（chrome://extensions/）
- 插件弹窗的标题栏（如果有）

## 常见问题

**Q: 图标显示模糊？**
A: 确保使用正确的尺寸，不要拉伸图片。使用矢量图或高分辨率图片进行缩放。

**Q: 图标没有更新？**
A: Chrome 会缓存图标，尝试完全关闭浏览器后重新打开，或者清除浏览器缓存。

**Q: 可以使用 SVG 吗？**
A: Chrome 扩展的图标必须使用 PNG 格式，不支持 SVG。但你可以将 SVG 转换为 PNG。

**Q: 图标背景不透明？**
A: 确保 PNG 文件支持透明通道（Alpha 通道）。使用支持透明的图片编辑工具。
