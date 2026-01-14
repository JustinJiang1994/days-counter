# Chrome Web Store 权限说明

## 当前申请的权限

### `storage` 权限

## 权限请求理由（英文版）

### 简短版本（推荐）
```
This extension uses the storage permission to save your date records and custom title settings locally and sync them across your devices when you're signed in to Chrome. Your data is stored securely and never shared with third parties.
```

### 详细版本
```
This extension requires the storage permission to:
1. Save your date records (target dates and remarks) locally in your browser
2. Store your custom title preference
3. Sync your data across devices when you're signed in to Chrome using chrome.storage.sync
4. Remember your welcome screen preference

All data is stored locally in your browser or synced through your Chrome account. No data is transmitted to third-party servers. The extension only uses the storage API and does not access any other browser data or websites.
```

## 权限请求理由（中文版）

### 简短版本（推荐）
```
此扩展使用存储权限来保存您的日期记录和自定义标题设置，并在您登录 Chrome 时跨设备同步。您的数据安全存储，不会与第三方共享。
```

### 详细版本
```
此扩展需要存储权限来：
1. 在浏览器本地保存您的日期记录（目标日期和备注）
2. 存储您的自定义标题偏好设置
3. 当您登录 Chrome 时，通过 chrome.storage.sync 跨设备同步您的数据
4. 记住您的欢迎屏幕偏好设置

所有数据都存储在您的浏览器本地或通过您的 Chrome 账户同步。不会向第三方服务器传输任何数据。此扩展仅使用存储 API，不会访问任何其他浏览器数据或网站。
```

## 在 Chrome Web Store 中填写

### 步骤
1. 登录 [Chrome Web Store 开发者控制台](https://chrome.google.com/webstore/devconsole)
2. 创建新应用或编辑现有应用
3. 在"隐私权做法"部分
4. 找到"权限"或"Permissions"部分
5. 填写权限使用理由

### 填写位置
- **Privacy practices** → **Single purpose**
- **Permissions** → **Justification**

## 隐私政策建议

如果使用 `chrome.storage.sync`，建议添加简单的隐私政策说明：

### 隐私政策要点
1. **数据收集**：仅收集用户主动输入的日期记录和标题设置
2. **数据存储**：数据存储在浏览器本地或通过 Chrome 账户同步
3. **数据使用**：仅用于在扩展内显示和管理日期记录
4. **数据共享**：不与任何第三方共享数据
5. **数据删除**：用户可以通过删除扩展来删除所有数据

## 常见问题

### Q: 为什么需要 storage 权限？
A: 扩展需要保存用户的日期记录、自定义标题等设置，并在用户登录 Chrome 时跨设备同步这些数据。

### Q: 数据会发送到第三方服务器吗？
A: 不会。数据仅存储在浏览器本地或通过 Google 官方的 Chrome 同步服务同步，不会发送到任何第三方服务器。

### Q: 会访问其他网站数据吗？
A: 不会。扩展仅使用存储 API，不访问任何网站或浏览器其他数据。

## 最佳实践

1. **简洁明了** - 用简短的语言说明权限用途
2. **用户友好** - 用非技术语言解释
3. **诚实透明** - 准确说明数据使用方式
4. **强调隐私** - 明确说明数据不会共享
