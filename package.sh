#!/bin/bash
# Chrome 插件打包脚本
# 用于准备上传到 Chrome Web Store 的 ZIP 文件

# 设置变量
PLUGIN_NAME="days-counter"
VERSION=$(grep '"version"' manifest.json | cut -d'"' -f4)
ZIP_NAME="${PLUGIN_NAME}_v${VERSION}.zip"

# 创建临时目录
TEMP_DIR=$(mktemp -d)
PLUGIN_DIR="${TEMP_DIR}/${PLUGIN_NAME}"

echo "开始打包 Chrome 插件..."
echo "版本: ${VERSION}"
echo "输出文件: ${ZIP_NAME}"
echo ""

# 创建插件目录
mkdir -p "${PLUGIN_DIR}"

# 复制必需的文件
echo "复制文件..."

# 核心文件
cp manifest.json "${PLUGIN_DIR}/"
cp popup.html "${PLUGIN_DIR}/"
cp popup.css "${PLUGIN_DIR}/"
cp popup.js "${PLUGIN_DIR}/"
cp background.js "${PLUGIN_DIR}/"

# 工具函数目录
mkdir -p "${PLUGIN_DIR}/utils"
cp utils/dateUtil.js "${PLUGIN_DIR}/utils/"
cp utils/storageUtil.js "${PLUGIN_DIR}/utils/"

# 图标目录
mkdir -p "${PLUGIN_DIR}/icons"
cp icons/icon16.png "${PLUGIN_DIR}/icons/"
cp icons/icon48.png "${PLUGIN_DIR}/icons/"
cp icons/icon128.png "${PLUGIN_DIR}/icons/"

# 创建 ZIP 文件
echo "创建 ZIP 文件..."
cd "${TEMP_DIR}"
zip -r "${ZIP_NAME}" "${PLUGIN_NAME}" -x "*.DS_Store" "*.git*"

# 移动到项目目录
mv "${ZIP_NAME}" "${OLDPWD}/"

# 清理临时目录
rm -rf "${TEMP_DIR}"

echo ""
echo "✅ 打包完成！"
echo "📦 文件位置: $(pwd)/${ZIP_NAME}"
echo ""
echo "📋 包含的文件："
echo "  - manifest.json"
echo "  - popup.html, popup.css, popup.js"
echo "  - background.js"
echo "  - utils/dateUtil.js, utils/storageUtil.js"
echo "  - icons/icon16.png, icon48.png, icon128.png"
echo ""
echo "📤 现在可以上传到 Chrome Web Store 了！"
