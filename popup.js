/**
 * 弹窗主逻辑
 */

// DOM元素
let recordsContainer, emptyState, addBtn, addModal, closeAddModal, cancelAddBtn, confirmAddBtn;
let dateInput, remarkInput, dateError;
let selectAll, batchDeleteBtn, toolbar;
let welcomeModal, closeWelcomeModal, confirmWelcomeBtn, dontShowAgain;
let mainTitle, settingsBtn;
let titleModal, closeTitleModal, cancelTitleBtn, confirmTitleBtn, titleInput, titleError;

// 选中的记录ID集合
let selectedIds = new Set();

// 当前自定义标题
let currentCustomTitle = '';

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  initElements();
  bindEvents();
  await loadCustomTitle();
  // 如果有标题，才检查欢迎引导
  if (currentCustomTitle && currentCustomTitle.trim() !== '') {
    await checkWelcome();
  }
  await loadRecords();
});

/**
 * 初始化DOM元素
 */
function initElements() {
  recordsContainer = document.getElementById('recordsContainer');
  emptyState = document.getElementById('emptyState');
  addBtn = document.getElementById('addBtn');
  addModal = document.getElementById('addModal');
  closeAddModal = document.getElementById('closeAddModal');
  cancelAddBtn = document.getElementById('cancelAddBtn');
  confirmAddBtn = document.getElementById('confirmAddBtn');
  dateInput = document.getElementById('dateInput');
  remarkInput = document.getElementById('remarkInput');
  dateError = document.getElementById('dateError');
  selectAll = document.getElementById('selectAll');
  batchDeleteBtn = document.getElementById('batchDeleteBtn');
  toolbar = document.getElementById('toolbar');
  welcomeModal = document.getElementById('welcomeModal');
  closeWelcomeModal = document.getElementById('closeWelcomeModal');
  confirmWelcomeBtn = document.getElementById('confirmWelcomeBtn');
  dontShowAgain = document.getElementById('dontShowAgain');
  mainTitle = document.getElementById('mainTitle');
  settingsBtn = document.getElementById('settingsBtn');
  titleModal = document.getElementById('titleModal');
  closeTitleModal = document.getElementById('closeTitleModal');
  cancelTitleBtn = document.getElementById('cancelTitleBtn');
  confirmTitleBtn = document.getElementById('confirmTitleBtn');
  titleInput = document.getElementById('titleInput');
  titleError = document.getElementById('titleError');
}

/**
 * 绑定事件
 */
function bindEvents() {
  // 添加日期按钮
  addBtn.addEventListener('click', () => {
    showAddModal();
  });

  // 关闭添加弹窗
  closeAddModal.addEventListener('click', hideAddModal);
  cancelAddBtn.addEventListener('click', hideAddModal);

  // 确认添加
  confirmAddBtn.addEventListener('click', handleAddRecord);

  // 日期输入框回车确认
  dateInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleAddRecord();
    }
  });

  // 备注输入框回车确认
  remarkInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleAddRecord();
    }
  });

  // 全选/取消全选
  selectAll.addEventListener('change', handleSelectAll);

  // 批量删除
  batchDeleteBtn.addEventListener('click', handleBatchDelete);

  // 欢迎弹窗
  closeWelcomeModal.addEventListener('click', hideWelcomeModal);
  confirmWelcomeBtn.addEventListener('click', hideWelcomeModal);

  // 设置按钮
  settingsBtn.addEventListener('click', showTitleModal);

  // 标题设置弹窗
  closeTitleModal.addEventListener('click', hideTitleModal);
  cancelTitleBtn.addEventListener('click', hideTitleModal);
  confirmTitleBtn.addEventListener('click', handleSaveTitle);

  // 标题输入框回车确认
  titleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleSaveTitle();
    }
  });

  // 点击模态框外部关闭
  addModal.addEventListener('click', (e) => {
    if (e.target === addModal) {
      hideAddModal();
    }
  });

  welcomeModal.addEventListener('click', (e) => {
    if (e.target === welcomeModal) {
      hideWelcomeModal();
    }
  });

  titleModal.addEventListener('click', (e) => {
    if (e.target === titleModal) {
      hideTitleModal();
    }
  });
}

/**
 * 加载自定义标题并更新显示
 */
async function loadCustomTitle() {
  const customTitle = await getCustomTitle();
  currentCustomTitle = customTitle;
  updateTitle();
  
  // 如果没有标题，显示设置弹窗（延迟显示，确保DOM已加载）
  if (!customTitle || customTitle.trim() === '') {
    setTimeout(() => {
      showTitleModal();
    }, 100);
  }
}

/**
 * 更新标题显示
 */
function updateTitle() {
  if (currentCustomTitle && currentCustomTitle.trim() !== '') {
    mainTitle.textContent = currentCustomTitle;
    document.title = currentCustomTitle;
  } else {
    mainTitle.textContent = '重要日子记录';
    document.title = '重要日子记录';
  }
}

/**
 * 显示标题设置弹窗
 */
function showTitleModal() {
  titleInput.value = currentCustomTitle;
  titleError.textContent = '';
  titleModal.classList.add('show');
  titleInput.focus();
}

/**
 * 隐藏标题设置弹窗
 */
function hideTitleModal() {
  titleModal.classList.remove('show');
  titleError.textContent = '';
}

/**
 * 处理保存标题
 */
async function handleSaveTitle() {
  const title = titleInput.value.trim();
  
  if (!title || title === '') {
    titleError.textContent = '请输入标题';
    return;
  }
  
  if (title.length > 30) {
    titleError.textContent = '标题不能超过30个字符';
    return;
  }
  
  try {
    await saveCustomTitle(title);
    currentCustomTitle = title;
    updateTitle();
    hideTitleModal();
  } catch (error) {
    titleError.textContent = '保存失败，请重试';
    console.error('保存标题错误:', error);
  }
}

/**
 * 检查是否需要显示欢迎引导
 */
async function checkWelcome() {
  const hasShown = await hasShownWelcome();
  if (!hasShown) {
    showWelcomeModal();
  }
}

/**
 * 显示欢迎弹窗
 */
function showWelcomeModal() {
  welcomeModal.classList.add('show');
}

/**
 * 隐藏欢迎弹窗
 */
async function hideWelcomeModal() {
  welcomeModal.classList.remove('show');
  if (dontShowAgain.checked) {
    await setShownWelcome();
  }
}

/**
 * 显示添加日期弹窗
 */
function showAddModal() {
  dateInput.value = '';
  remarkInput.value = '';
  dateError.textContent = '';
  addModal.classList.add('show');
  // 设置日期输入框的默认值为今天
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;
  dateInput.focus();
}

/**
 * 隐藏添加日期弹窗
 */
function hideAddModal() {
  addModal.classList.remove('show');
  dateError.textContent = '';
}

/**
 * 处理添加记录
 */
async function handleAddRecord() {
  const dateValue = dateInput.value;
  const remarkValue = remarkInput.value.trim();

  // 验证日期
  const validation = validateDate(dateValue);
  if (!validation.valid) {
    dateError.textContent = validation.message;
    return;
  }

  dateError.textContent = '';

  try {
    // 添加记录
    await addRecord({
      targetDate: dateValue,
      remark: remarkValue
    });

    // 关闭弹窗并刷新列表
    hideAddModal();
    await loadRecords();
  } catch (error) {
    dateError.textContent = '添加失败，请重试';
    console.error('添加记录错误:', error);
  }
}

/**
 * 加载并显示所有记录
 */
async function loadRecords() {
  let records = await getRecords();
  
  // 清空选中状态
  selectedIds.clear();
  updateToolbar();

  if (records.length === 0) {
    emptyState.style.display = 'block';
    recordsContainer.innerHTML = '';
    recordsContainer.appendChild(emptyState);
    toolbar.style.display = 'none';
    return;
  }

  // 按日期排序：未来日期在前，过去日期在后（从未来到过去）
  records = sortRecordsByDate(records);

  emptyState.style.display = 'none';
  
  // 清空容器
  recordsContainer.innerHTML = '';

  // 渲染每条记录
  records.forEach(record => {
    const recordElement = createRecordElement(record);
    recordsContainer.appendChild(recordElement);
  });

  // 如果有记录，显示工具栏
  if (records.length > 0) {
    toolbar.style.display = 'flex';
    // 确保工具栏状态正确更新
    updateToolbar();
  }
}

/**
 * 按日期排序记录（从未来到过去）
 * @param {Array} records - 记录数组
 * @returns {Array} - 排序后的记录数组
 */
function sortRecordsByDate(records) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return records.sort((a, b) => {
    const dateA = new Date(a.targetDate + 'T00:00:00');
    const dateB = new Date(b.targetDate + 'T00:00:00');
    
    // 未来日期排在前面（降序）
    // 如果都是未来日期或都是过去日期，按日期降序排列
    // 如果一个是未来一个是过去，未来日期排在前面
    const isAFuture = dateA > today;
    const isBFuture = dateB > today;
    
    if (isAFuture && !isBFuture) {
      return -1; // A是未来，B是过去，A排在前面
    } else if (!isAFuture && isBFuture) {
      return 1; // A是过去，B是未来，B排在前面
    } else {
      // 都是未来或都是过去，按日期降序排列（日期大的在前）
      return dateB - dateA;
    }
  });
}

/**
 * 创建记录元素
 */
function createRecordElement(record) {
  const div = document.createElement('div');
  div.className = 'record-item';
  div.dataset.id = record.id;

  // 计算已过天数
  const result = calculateDaysPassed(record.targetDate);

  div.innerHTML = `
    <input type="checkbox" class="record-checkbox" data-id="${record.id}">
    <div class="record-content">
      <div class="record-date">${record.targetDate}</div>
      ${record.remark ? `<div class="record-remark">${record.remark}</div>` : ''}
      <div class="record-days ${result.isFuture ? 'future' : ''} ${result.isToday ? 'today' : ''}">${result.message}</div>
    </div>
    <div class="record-actions">
      <button class="btn btn-danger btn-small delete-btn" data-id="${record.id}">删除</button>
    </div>
  `;

  // 绑定删除按钮事件
  const deleteBtn = div.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', () => {
    handleDeleteRecord(record.id);
  });

  // 绑定复选框事件
  const checkbox = div.querySelector('.record-checkbox');
  checkbox.addEventListener('change', (e) => {
    handleRecordSelect(record.id, e.target.checked);
  });

  return div;
}

/**
 * 处理删除记录
 */
async function handleDeleteRecord(id) {
  if (confirm('确定要删除这条记录吗？')) {
    try {
      await deleteRecord(id);
      await loadRecords();
    } catch (error) {
      alert('删除失败，请重试');
      console.error('删除记录错误:', error);
    }
  }
}

/**
 * 处理记录选择
 */
function handleRecordSelect(id, checked) {
  if (checked) {
    selectedIds.add(id);
  } else {
    selectedIds.delete(id);
  }
  updateToolbar();
  updateRecordSelection();
}

/**
 * 处理全选/取消全选
 */
function handleSelectAll() {
  const checked = selectAll.checked;
  const checkboxes = document.querySelectorAll('.record-checkbox');
  
  // 清空选中状态
  selectedIds.clear();
  
  checkboxes.forEach(checkbox => {
    checkbox.checked = checked;
    const id = checkbox.getAttribute('data-id');
    if (id && checked) {
      selectedIds.add(id);
    }
  });
  
  console.log('全选状态:', {
    checked,
    selectedCount: selectedIds.size,
    totalCheckboxes: checkboxes.length
  });
  
  // 更新UI状态
  updateRecordSelection();
  updateToolbar();
}

/**
 * 更新记录选中样式
 */
function updateRecordSelection() {
  const recordItems = document.querySelectorAll('.record-item');
  recordItems.forEach(item => {
    const id = item.dataset.id;
    if (selectedIds.has(id)) {
      item.classList.add('selected');
    } else {
      item.classList.remove('selected');
    }
  });
}

/**
 * 更新工具栏状态
 */
function updateToolbar() {
  const records = document.querySelectorAll('.record-item');
  const allSelected = records.length > 0 && selectedIds.size === records.length;
  selectAll.checked = allSelected;
  
  // 更新批量删除按钮状态
  const hasSelection = selectedIds.size > 0;
  batchDeleteBtn.disabled = !hasSelection;
  
  if (!hasSelection) {
    batchDeleteBtn.style.opacity = '0.5';
    batchDeleteBtn.style.cursor = 'not-allowed';
    batchDeleteBtn.setAttribute('aria-disabled', 'true');
  } else {
    batchDeleteBtn.style.opacity = '1';
    batchDeleteBtn.style.cursor = 'pointer';
    batchDeleteBtn.removeAttribute('aria-disabled');
  }
}

/**
 * 处理批量删除
 */
async function handleBatchDelete(event) {
  // 阻止事件冒泡
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  
  // 检查按钮是否被禁用
  if (batchDeleteBtn.disabled || selectedIds.size === 0) {
    console.log('批量删除被阻止：按钮禁用或没有选中项', {
      disabled: batchDeleteBtn.disabled,
      selectedCount: selectedIds.size
    });
    return;
  }

  const count = selectedIds.size;
  const idsToDelete = Array.from(selectedIds);
  
  if (confirm(`确定要删除选中的 ${count} 条记录吗？`)) {
    try {
      console.log('开始批量删除', idsToDelete);
      
      // 清空选中状态（在删除前清空，避免UI闪烁）
      selectedIds.clear();
      updateToolbar();
      
      // 执行删除
      await deleteRecords(idsToDelete);
      
      // 重新加载记录
      await loadRecords();
      
      console.log('批量删除成功');
    } catch (error) {
      alert('批量删除失败，请重试');
      console.error('批量删除错误:', error);
      // 重新加载记录以恢复状态
      await loadRecords();
    }
  }
}
