/**
 * 日期计算工具函数
 */

/**
 * 计算指定日期与当前日期之间的已过天数
 * @param {string} targetDate - 目标日期，格式：YYYY-MM-DD
 * @returns {Object} - {days: number, message: string, isFuture: boolean}
 */
function calculateDaysPassed(targetDate) {
  try {
    // 解析目标日期
    const target = new Date(targetDate + 'T00:00:00');
    const now = new Date();
    
    // 设置当前日期为当天的00:00:00，忽略时分秒
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetDateOnly = new Date(target.getFullYear(), target.getMonth(), target.getDate());
    
    // 计算差值（毫秒）
    const diffTime = today - targetDateOnly;
    
    // 转换为天数
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      const daysRemaining = Math.abs(diffDays);
      return {
        days: daysRemaining,
        message: `还有 ${daysRemaining} 天`,
        isFuture: true
      };
    } else if (diffDays === 0) {
      return {
        days: 0,
        message: '就是今天',
        isFuture: false,
        isToday: true
      };
    } else {
      return {
        days: diffDays,
        message: `已过 ${diffDays} 天`,
        isFuture: false
      };
    }
  } catch (error) {
    return {
      days: 0,
      message: '日期计算错误',
      isFuture: false,
      error: true
    };
  }
}

/**
 * 验证日期格式是否正确
 * @param {string} dateString - 日期字符串，格式：YYYY-MM-DD
 * @returns {Object} - {valid: boolean, message: string}
 */
function validateDate(dateString) {
  if (!dateString || dateString.trim() === '') {
    return {
      valid: false,
      message: '请输入日期'
    };
  }
  
  // 检查格式：YYYY-MM-DD
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) {
    return {
      valid: false,
      message: '请输入正确的日期格式：YYYY-MM-DD'
    };
  }
  
  // 检查日期是否有效
  const date = new Date(dateString + 'T00:00:00');
  const year = parseInt(dateString.split('-')[0]);
  const month = parseInt(dateString.split('-')[1]);
  const day = parseInt(dateString.split('-')[2]);
  
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return {
      valid: false,
      message: '请输入有效的日期'
    };
  }
  
  return {
    valid: true,
    message: ''
  };
}

/**
 * 格式化日期显示
 * @param {string} dateString - 日期字符串，格式：YYYY-MM-DD
 * @returns {string} - 格式化后的日期字符串
 */
function formatDate(dateString) {
  try {
    const date = new Date(dateString + 'T00:00:00');
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch (error) {
    return dateString;
  }
}
