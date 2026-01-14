/**
 * 存储操作工具函数
 */

/**
 * 迁移本地数据到同步存储（一次性操作）
 * @returns {Promise<boolean>} - 是否成功迁移
 */
async function migrateLocalToSync() {
  try {
    // 检查是否已经迁移过
    const migrated = await chrome.storage.sync.get(['dataMigrated']);
    if (migrated.dataMigrated) {
      return false; // 已经迁移过
    }

    // 从本地存储读取数据
    const localData = await chrome.storage.local.get(['dateRecords', 'userName', 'customTitle', 'hasShownWelcome']);
    
    // 检查同步存储是否已有数据
    const syncData = await chrome.storage.sync.get(['dateRecords', 'customTitle']);
    
    // 如果同步存储没有数据，但本地有数据，则迁移
    if ((localData.dateRecords && localData.dateRecords.length > 0 && !syncData.dateRecords) ||
        (localData.userName && !syncData.customTitle) ||
        (localData.customTitle && !syncData.customTitle)) {
      const dataToSync = {};
      
      if (localData.dateRecords && localData.dateRecords.length > 0) {
        dataToSync.dateRecords = localData.dateRecords;
      }
      
      // 优先使用customTitle，如果没有则使用userName生成标题
      if (localData.customTitle) {
        dataToSync.customTitle = localData.customTitle;
      } else if (localData.userName) {
        // 迁移旧数据：将userName转换为customTitle格式
        dataToSync.customTitle = `${localData.userName}的重要日子`;
      }
      
      if (localData.hasShownWelcome) {
        dataToSync.hasShownWelcome = localData.hasShownWelcome;
      }
      
      // 检查数据大小
      const dataSize = JSON.stringify(dataToSync).length;
      if (dataSize > 8000) {
        console.warn('本地数据过大，无法完全迁移到同步存储');
        return false;
      }
      
      // 迁移数据
      if (Object.keys(dataToSync).length > 0) {
        await chrome.storage.sync.set(dataToSync);
        // 标记已迁移
        await chrome.storage.sync.set({ dataMigrated: true });
        console.log('数据已从本地存储迁移到同步存储');
        return true;
      }
    }
    
    // 标记已迁移（即使没有数据需要迁移）
    await chrome.storage.sync.set({ dataMigrated: true });
    return false;
  } catch (error) {
    console.error('数据迁移失败:', error);
    return false;
  }
}

/**
 * 获取所有日期记录
 * @returns {Promise<Array>} - 日期记录数组
 */
async function getRecords() {
  try {
    // 首次获取时尝试迁移数据
    await migrateLocalToSync();
    
    const result = await chrome.storage.sync.get(['dateRecords']);
    return result.dateRecords || [];
  } catch (error) {
    console.error('获取记录失败:', error);
    return [];
  }
}

/**
 * 保存所有日期记录
 * @param {Array} records - 日期记录数组
 * @returns {Promise<void>}
 */
async function saveRecords(records) {
  try {
    // 检查数据大小（sync存储限制每个项目约8KB）
    const dataSize = JSON.stringify(records).length;
    if (dataSize > 8000) {
      throw new Error('数据量过大，无法同步。请删除部分记录。');
    }
    await chrome.storage.sync.set({ dateRecords: records });
  } catch (error) {
    console.error('保存记录失败:', error);
    // 如果是大小限制错误，尝试降级到local存储
    if (error.message && error.message.includes('过大')) {
      throw error;
    }
    // 其他错误也尝试降级
    try {
      await chrome.storage.local.set({ dateRecords: records });
      console.warn('同步存储失败，已降级到本地存储');
    } catch (localError) {
      throw error;
    }
  }
}

/**
 * 添加新的日期记录
 * @param {Object} record - 日期记录对象 {targetDate: string, remark: string}
 * @returns {Promise<Object>} - 添加后的记录（包含id）
 */
async function addRecord(record) {
  try {
    const records = await getRecords();
    const newId = String(Date.now() + Math.random());
    const newRecord = {
      id: newId,
      targetDate: record.targetDate,
      remark: record.remark || ''
    };
    records.push(newRecord);
    await saveRecords(records);
    return newRecord;
  } catch (error) {
    console.error('添加记录失败:', error);
    throw error;
  }
}

/**
 * 删除指定ID的日期记录
 * @param {string} id - 记录ID
 * @returns {Promise<void>}
 */
async function deleteRecord(id) {
  try {
    const records = await getRecords();
    const filteredRecords = records.filter(record => record.id !== id);
    await saveRecords(filteredRecords);
  } catch (error) {
    console.error('删除记录失败:', error);
    throw error;
  }
}

/**
 * 批量删除多个ID的日期记录
 * @param {Array<string>} ids - 记录ID数组
 * @returns {Promise<void>}
 */
async function deleteRecords(ids) {
  try {
    const records = await getRecords();
    const filteredRecords = records.filter(record => !ids.includes(record.id));
    await saveRecords(filteredRecords);
  } catch (error) {
    console.error('批量删除记录失败:', error);
    throw error;
  }
}

/**
 * 检查是否已显示过首次安装引导
 * @returns {Promise<boolean>}
 */
async function hasShownWelcome() {
  try {
    const result = await chrome.storage.sync.get(['hasShownWelcome']);
    return result.hasShownWelcome || false;
  } catch (error) {
    return false;
  }
}

/**
 * 标记已显示首次安装引导
 * @returns {Promise<void>}
 */
async function setShownWelcome() {
  try {
    await chrome.storage.sync.set({ hasShownWelcome: true });
  } catch (error) {
    console.error('保存欢迎提示状态失败:', error);
  }
}

/**
 * 获取自定义标题
 * @returns {Promise<string>} - 自定义标题，如果未设置则返回空字符串
 */
async function getCustomTitle() {
  try {
    // 首次获取时尝试迁移数据
    await migrateLocalToSync();
    
    const result = await chrome.storage.sync.get(['customTitle']);
    return result.customTitle || '';
  } catch (error) {
    console.error('获取自定义标题失败:', error);
    return '';
  }
}

/**
 * 保存自定义标题
 * @param {string} title - 自定义标题
 * @returns {Promise<void>}
 */
async function saveCustomTitle(title) {
  try {
    await chrome.storage.sync.set({ customTitle: title.trim() });
  } catch (error) {
    console.error('保存自定义标题失败:', error);
    throw error;
  }
}
