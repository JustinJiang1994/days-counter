/**
 * 后台服务工作线程
 * 用于处理插件安装事件等
 */

// 监听插件安装事件
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // 首次安装时，hasShownWelcome 会在 popup.js 中处理
    console.log('日期天数计算器已安装');
  } else if (details.reason === 'update') {
    console.log('日期天数计算器已更新');
  }
});
