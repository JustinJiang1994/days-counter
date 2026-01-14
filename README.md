# Days Counter - 重要日子记录

一款优雅的 Chrome 浏览器扩展插件，帮助您记录和追踪重要日期的天数变化。支持自定义标题、数据云端同步，让您随时了解距离重要日子还有多久，或已经过去了多少天。

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Chrome](https://img.shields.io/badge/Chrome-120%2B-green.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

## ✨ 功能特性

### 核心功能
- 📅 **日期记录管理** - 轻松添加、删除和批量管理重要日期
- 🔢 **智能天数计算** - 自动计算已过天数或剩余天数
- 🎨 **自定义标题** - 完全自定义插件标题，打造专属体验
- ☁️ **云端同步** - 数据跟随 Chrome 账户同步，多设备无缝使用
- 📊 **智能排序** - 自动按日期排序，未来日期优先显示

### 显示效果
- 🟢 **今天** - 显示"就是今天"，绿色高亮
- 🔴 **未来日期** - 显示"还有 X 天"，红色标识
- 🔵 **过去日期** - 显示"已过 X 天"，蓝色标识

### 用户体验
- 🎯 **简洁美观** - 现代化的 UI 设计，渐变背景和流畅动画
- ⚡ **快速响应** - 优化的性能，流畅的操作体验
- 🔒 **数据安全** - 数据仅存储在本地和您的 Chrome 账户，完全私密
- 📱 **跨设备** - 登录同一 Chrome 账户即可同步所有记录

## 📦 安装方法

### 从 Chrome Web Store 安装（推荐）

1. 访问 [Chrome Web Store](https://chrome.google.com/webstore) 搜索"重要日子记录"
2. 点击"添加至 Chrome"
3. 确认安装

### 开发者模式安装

1. 下载或克隆本项目
2. 打开 Chrome 浏览器，访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目目录

## 🚀 使用指南

### 首次使用

1. **设置标题**
   - 首次打开插件会提示设置自定义标题
   - 输入您想要的标题（如"我的重要日子"、"工作日程"等）
   - 点击"确认"保存

2. **添加日期**
   - 点击"添加日期"按钮
   - 选择日期（默认今天）
   - 可选：添加备注说明
   - 点击"确认"完成添加

### 日常使用

- **查看记录** - 打开插件即可查看所有日期记录和天数
- **删除记录** - 点击记录右侧的"删除"按钮
- **批量删除** - 勾选多条记录，点击"批量删除"
- **修改标题** - 点击标题旁的 ⚙️ 按钮

### 日期显示说明

- **未来日期**：显示"还有 X 天"（红色）
- **今天**：显示"就是今天"（绿色）
- **过去日期**：显示"已过 X 天"（蓝色）

## 🛠️ 技术栈

- **Manifest V3** - Chrome 扩展最新标准
- **HTML/CSS/JavaScript** - 前端技术
- **Chrome Storage API** - 数据存储和同步
- **Chrome Extension API** - 浏览器交互

## 📁 项目结构

```
days-counter/
├── manifest.json          # 插件配置文件
├── popup.html              # 弹窗界面
├── popup.css               # 样式文件
├── popup.js                # 主逻辑
├── background.js           # 后台服务
├── utils/                  # 工具函数
│   ├── dateUtil.js         # 日期计算工具
│   └── storageUtil.js      # 存储操作工具
├── icons/                  # 插件图标
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── package.sh              # 打包脚本
└── README.md               # 项目说明
```

## 🔧 开发说明

### 本地开发

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd days-counter
   ```

2. **加载到 Chrome**
   - 打开 `chrome://extensions/`
   - 开启"开发者模式"
   - 点击"加载已解压的扩展程序"
   - 选择项目目录

3. **修改代码**
   - 修改代码后，在扩展管理页面点击刷新按钮 🔄
   - 或重新加载扩展

### 打包发布

使用提供的打包脚本：

```bash
chmod +x package.sh
./package.sh
```

脚本会自动：
- 读取版本号
- 创建包含必需文件的 ZIP
- 排除开发文件（测试、文档等）

输出文件：`days-counter_v1.0.0.zip`

### 核心功能实现

- **日期计算**：`utils/dateUtil.js` 中的 `calculateDaysPassed()`
- **数据存储**：`utils/storageUtil.js` 中的存储操作函数
- **UI 交互**：`popup.js` 中的事件处理

## 📊 数据存储

### 存储方式
- **主要存储**：`chrome.storage.sync` - 跟随 Chrome 账户同步
- **降级方案**：`chrome.storage.local` - 本地存储（同步失败时）

### 存储内容
- 日期记录（`dateRecords`）
- 自定义标题（`customTitle`）
- 欢迎提示状态（`hasShownWelcome`）

### 数据格式
```json
{
  "dateRecords": [
    {
      "id": "1234567890.123",
      "targetDate": "2024-01-01",
      "remark": "新年"
    }
  ],
  "customTitle": "我的重要日子",
  "hasShownWelcome": true
}
```

## 🔒 隐私与安全

- ✅ **仅本地存储** - 数据存储在您的浏览器和 Chrome 账户
- ✅ **最小权限** - 仅申请必需的 `storage` 权限
- ✅ **无数据上传** - 不向第三方服务器发送任何数据
- ✅ **账户同步** - 数据通过 Google 官方同步服务加密传输

## 📝 更新日志

### v1.0.0 (2024-01-14)
- ✨ 初始版本发布
- ✅ 日期记录管理功能
- ✅ 自定义标题功能
- ✅ 云端同步功能
- ✅ 美观的 UI 设计
- ✅ 智能日期排序

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 🙏 致谢

感谢所有使用和支持本项目的用户！

## 📮 反馈

如有问题或建议，欢迎：
- 提交 [Issue](https://github.com/your-username/days-counter/issues)
- 发送邮件反馈

---

**Made with ❤️ for better date tracking**
