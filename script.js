// 页面切换逻辑
const mainContent = document.querySelector('.main-content');
const navItems = document.querySelectorAll('.nav-item');

// 初始化页面
function initPages() {
  // 创建三个页面容器
  const pages = ['home', 'add', 'profile'];
  pages.forEach(page => {
    const pageElement = document.createElement('div');
    pageElement.className = `page ${page === 'home' ? 'active' : ''}`;
    pageElement.id = page;
    mainContent.appendChild(pageElement);
  });

  // 渲染各页面内容
  renderHomePage();
  renderAddPage();
  renderProfilePage();

  // 绑定导航事件
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const page = item.dataset.page;
      switchPage(page);
    });
  });
}

// 切换页面
function switchPage(page) {
  // 更新导航状态
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === page) {
      item.classList.add('active');
    }
  });

  // 更新页面显示
  document.querySelectorAll('.page').forEach(pageElement => {
    pageElement.classList.remove('active');
  });
  document.getElementById(page).classList.add('active');

  // 如果切换到首页，重新渲染列表
  if (page === 'home') {
    renderHomePage();
  }
}

// 数据存储管理
class DataStorage {
  constructor() {
    this.key = 'fragments';
  }

  // 获取所有碎片
  getAll() {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : [];
  }

  // 保存碎片
  save(fragment) {
    const fragments = this.getAll();
    fragment.id = Date.now().toString();
    fragment.createdAt = new Date().toISOString();
    fragments.push(fragment);
    localStorage.setItem(this.key, JSON.stringify(fragments));
    return fragment;
  }

  // 搜索碎片
  search(query) {
    const fragments = this.getAll();
    if (!query) return fragments;
    return fragments.filter(fragment => 
      fragment.content.toLowerCase().includes(query.toLowerCase()) ||
      fragment.title.toLowerCase().includes(query.toLowerCase())
    );
  }

  // 按标签筛选
  filterByTag(tag) {
    const fragments = this.getAll();
    if (!tag || tag === 'all') return fragments;
    return fragments.filter(fragment => fragment.tag === tag);
  }

  // 获取所有标签
  getTags() {
    const fragments = this.getAll();
    const tags = new Set(fragments.map(fragment => fragment.tag));
    return Array.from(tags);
  }
}

const storage = new DataStorage();

// 渲染首页
function renderHomePage() {
  const homePage = document.getElementById('home');
  homePage.innerHTML = `
    <div class="search-module">
      <input type="text" class="search-input" placeholder="输入关键词搜索碎片..." id="searchInput">
    </div>
    <div class="filter-module">
      <select class="filter-select" id="filterSelect">
        <option value="all">全部标签</option>
      </select>
    </div>
    <div class="fragment-list" id="fragmentList">
      <!-- 碎片列表将动态生成 -->
    </div>
  `;

  // 填充标签选项
  const filterSelect = document.getElementById('filterSelect');
  const tags = storage.getTags();
  tags.forEach(tag => {
    const option = document.createElement('option');
    option.value = tag;
    option.textContent = tag;
    filterSelect.appendChild(option);
  });

  // 渲染碎片列表
  renderFragmentList();

  // 绑定搜索事件
  document.getElementById('searchInput').addEventListener('input', renderFragmentList);
  document.getElementById('filterSelect').addEventListener('change', renderFragmentList);
}

// 渲染碎片列表
function renderFragmentList() {
  const fragmentList = document.getElementById('fragmentList');
  const searchInput = document.getElementById('searchInput').value;
  const filterSelect = document.getElementById('filterSelect').value;

  // 先搜索，再筛选
  let fragments = storage.search(searchInput);
  fragments = fragments.filter(fragment => 
    filterSelect === 'all' || fragment.tag === filterSelect
  );

  if (fragments.length === 0) {
    if (searchInput || filterSelect !== 'all') {
      fragmentList.innerHTML = '<div class="search-empty">未找到相关内容，更换关键词试试！</div>';
    } else {
      fragmentList.innerHTML = '<div class="empty-state">暂无碎片，快去添加吧～</div>';
    }
    return;
  }

  // 按时间倒序排序
  fragments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  fragmentList.innerHTML = fragments.map(fragment => `
    <div class="fragment-card">
      <div class="card-header">
        <h3 class="card-title">${fragment.title || '无标题'}</h3>
        <span class="card-time">${formatDate(fragment.createdAt)}</span>
      </div>
      <div class="card-content">${fragment.content}</div>
      <div class="card-footer">
        <span class="card-category">${fragment.tag || '未分类'}</span>
        ${fragment.link ? `<a href="${fragment.link}" class="view-original" target="_blank">查看原文</a>` : ''}
      </div>
    </div>
  `).join('');
}

// 格式化日期
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// 渲染添加页
function renderAddPage() {
  const addPage = document.getElementById('add');
  addPage.innerHTML = `
    <div class="input-module">
      <textarea class="text-input" placeholder="输入/粘贴碎片文字（评论/金句/短句）" id="textInput"></textarea>
      <input type="text" class="link-input" placeholder="原文链接（可选）" id="linkInput">
    </div>
    <div class="ai-module">
      <button class="ai-button" id="aiButton">AI 提炼</button>
    </div>
    <div class="save-module">
      <button class="save-button" id="saveButton">保存碎片</button>
      <div class="save-status" id="saveStatus"></div>
      <div class="error-message" id="errorMessage"></div>
    </div>
  `;

  // 绑定AI提炼按钮事件
  document.getElementById('aiButton').addEventListener('click', handleAiExtract);

  // 绑定保存按钮事件
  document.getElementById('saveButton').addEventListener('click', handleSaveFragment);
}

// 处理AI提炼
function handleAiExtract() {
  const textInput = document.getElementById('textInput');
  const linkInput = document.getElementById('linkInput');
  const errorMessage = document.getElementById('errorMessage');

  if (!textInput.value.trim() && !linkInput.value.trim()) {
    errorMessage.textContent = '请输入文本或链接';
    setTimeout(() => { errorMessage.textContent = ''; }, 3000);
    return;
  }

  // 模拟AI提炼过程
  const saveStatus = document.getElementById('saveStatus');
  saveStatus.innerHTML = '<span class="loading"></span> 正在AI提炼...';

  // 模拟异步操作
  setTimeout(() => {
    // 生成预览弹窗
    const previewModal = document.createElement('div');
    previewModal.className = 'preview-modal';
    previewModal.innerHTML = `
      <div class="preview-content">
        <div class="preview-header">
          <h3>AI提炼预览</h3>
          <button class="close-button" id="closePreview">×</button>
        </div>
        <div class="preview-body">
          <p><strong>提炼内容：</strong>${textInput.value.substring(0, 100)}${textInput.value.length > 100 ? '...' : ''}</p>
          ${linkInput.value ? `<p><strong>链接：</strong>${linkInput.value}</p>` : ''}
        </div>
        <div class="preview-actions">
          <button class="cancel-button" id="cancelPreview">取消</button>
          <button class="confirm-button" id="confirmPreview">确认</button>
        </div>
      </div>
    `;
    document.body.appendChild(previewModal);

    // 绑定弹窗事件
    document.getElementById('closePreview').addEventListener('click', () => {
      document.body.removeChild(previewModal);
    });

    document.getElementById('cancelPreview').addEventListener('click', () => {
      document.body.removeChild(previewModal);
    });

    document.getElementById('confirmPreview').addEventListener('click', () => {
      document.body.removeChild(previewModal);
      saveStatus.textContent = '提炼完成！';
      setTimeout(() => { saveStatus.textContent = ''; }, 2000);
    });

    saveStatus.textContent = '';
  }, 2000);
}

// 处理保存碎片
function handleSaveFragment() {
  const textInput = document.getElementById('textInput');
  const linkInput = document.getElementById('linkInput');
  const saveStatus = document.getElementById('saveStatus');
  const errorMessage = document.getElementById('errorMessage');

  if (!textInput.value.trim()) {
    errorMessage.textContent = '请输入碎片内容';
    setTimeout(() => { errorMessage.textContent = ''; }, 3000);
    return;
  }

  // 生成标题（取前20个字符）
  const title = textInput.value.trim().substring(0, 20);
  
  // 简单分类（这里使用固定分类，实际应用中可以根据内容自动分类）
  const tag = '未分类';

  // 保存碎片
  const fragment = {
    title,
    content: textInput.value.trim(),
    link: linkInput.value.trim(),
    tag
  };

  storage.save(fragment);

  // 显示保存状态
  saveStatus.textContent = '保存成功！';
  
  // 清空输入框
  textInput.value = '';
  linkInput.value = '';

  // 2秒后跳转到首页
  setTimeout(() => {
    saveStatus.textContent = '';
    switchPage('home');
  }, 2000);
}

// 渲染个人主页
function renderProfilePage() {
  const profilePage = document.getElementById('profile');
  profilePage.innerHTML = `
    <div class="product-info">
      <h2>产品说明</h2>
      <p>产品版本：v1.0.0</p>
      <p>产品简介：超碎片化信息管理工具，轻松收纳各类碎片干货</p>
      <ul class="feature-list">
        <li>本地存储</li>
        <li>AI提炼/精简</li>
        <li>搜索分类/标签</li>
      </ul>
    </div>
    <div class="data-info">
      <h2>数据说明</h2>
      <p>数据存储提示：所有数据仅保存在当前设备本地，卸载APP将清除数据</p>
      <p>简单使用提示：[添加碎片后，可在首页搜索/筛选查看]</p>
    </div>
  `;
}

// 初始化PWA功能
function initPWA() {
  // 检查是否支持Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js')
        .then(registration => {
          console.log('Service Worker 注册成功:', registration.scope);
        })
        .catch(error => {
          console.log('Service Worker 注册失败:', error);
        });
    });
  }
}

// 初始化应用
function initApp() {
  initPages();
  initPWA();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initApp);