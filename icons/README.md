# 图标文件说明

此目录需要包含以下三个尺寸的图标文件：

- `icon16.png` - 16x16 像素（浏览器工具栏图标）
- `icon48.png` - 48x48 像素（扩展管理页面图标）
- `icon128.png` - 128x128 像素（Chrome Web Store 图标）

## 图标要求

- 格式：PNG
- 尺寸：严格按照上述尺寸
- 内容：建议使用日历或日期相关的图标设计
- 背景：建议使用透明背景或与插件主题色（蓝色 #4285f4）搭配的背景

## 临时解决方案

在开发阶段，您可以使用以下方法创建临时图标：

1. 使用在线图标生成器（如 https://www.favicon-generator.org/）
2. 使用设计工具（如 Figma、Photoshop）创建简单图标
3. 使用命令行工具 ImageMagick 创建占位符图标

### 使用 ImageMagick 创建占位符（如果已安装）

```bash
# 创建 16x16 图标
convert -size 16x16 xc:#4285f4 -pointsize 10 -fill white -gravity center -annotate +0+0 "D" icon16.png

# 创建 48x48 图标
convert -size 48x48 xc:#4285f4 -pointsize 30 -fill white -gravity center -annotate +0+0 "D" icon48.png

# 创建 128x128 图标
convert -size 128x128 xc:#4285f4 -pointsize 80 -fill white -gravity center -annotate +0+0 "D" icon128.png
```

注意：在加载插件到 Chrome 之前，必须确保这三个图标文件存在，否则插件将无法正常加载。
