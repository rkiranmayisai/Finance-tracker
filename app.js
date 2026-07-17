// RedLedger App Logic

// Global Application State
let state = {
  currentUser: null,
  users: [],
  transactions: [],
  budgets: {},
  savingsGoals: [],
  activeTab: 'overview'
};

// Default User Data for Demo (Kiranmayi)
const DEMO_USER = {
  name: 'Kiranmayi',
  email: 'abc@gmail.com',
  password: '123'
};

// Default Sample Transactions for Kiranmayi
const SAMPLE_TRANSACTIONS = [
  { id: 't1', type: 'income', category: 'salary', amount: 50000, date: '2026-06-01', desc: 'Monthly Salary' },
  { id: 't2', type: 'expense', category: 'food', amount: 3500, date: '2026-06-02', desc: 'Gourmet Dinner' },
  { id: 't3', type: 'expense', category: 'travel', amount: 2000, date: '2026-06-03', desc: 'Cab Fares' },
  { id: 't4', type: 'expense', category: 'shopping', amount: 4500, date: '2026-06-04', desc: 'New Sneakers' },
  { id: 't5', type: 'expense', category: 'bills', amount: 3000, date: '2026-06-05', desc: 'Electricity & Internet' },
  { id: 't6', type: 'expense', category: 'food', amount: 1200, date: '2026-06-06', desc: 'Office Lunches' },
  { id: 't7', type: 'income', category: 'investments', amount: 5000, date: '2026-06-07', desc: 'Stock Dividends' },
  { id: 't8', type: 'expense', category: 'others', amount: 800, date: '2026-06-08', desc: 'Coffee & Snacks' }
];

const SAMPLE_BUDGETS = {
  'food': 6000,
  'travel': 3000,
  'shopping': 5000
};

const SAMPLE_SAVINGS_GOALS = [
  { id: 's1', name: 'Gaming PC', target: 80000, current: 64000 },
  { id: 's2', name: 'Summer Vacation', target: 50000, current: 30000 }
];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  initBackgroundCanvas();
  initLandingPage();
  setupEventListeners();
  checkAuthSession();
});

// Storage Helper: Initialize LocalStorage and setup demo account
function initStorage() {
  const users = localStorage.getItem('rl_users');
  if (!users) {
    localStorage.setItem('rl_users', JSON.stringify([DEMO_USER]));
    state.users = [DEMO_USER];
  } else {
    state.users = JSON.parse(users);
  }
}

// Background Canvas Effect: Floating red particles and grid lines
function initBackgroundCanvas() {
  const canvas = document.getElementById('gridCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  
  // Particle System
  const particles = [];
  const particleCount = 40;
  
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw Digital Grid
    ctx.strokeStyle = 'rgba(255, 59, 59, 0.02)';
    ctx.lineWidth = 1;
    const gridSize = 60;
    
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // Draw Particles
    particles.forEach(p => {
      ctx.fillStyle = `rgba(255, 59, 59, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Update Position
      p.x += p.speedX;
      p.y += p.speedY;
      
      // Boundaries
      if (p.x < 0 || p.x > width) p.speedX *= -1;
      if (p.y < 0 || p.y > height) p.speedY *= -1;
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Hook up scroll styles on Landing Navbar
function initLandingPage() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Render visual illustration elements in Hero using pure CSS and SVGs
  renderHeroVisual();
  renderLandingPreviewChart();
}

function renderHeroVisual() {
  const wrapper = document.querySelector('.visual-svg-wrapper');
  if (!wrapper) return;

  // Let's create an animated SVG graphic of a growing financial chart
  wrapper.innerHTML = `
    <svg width="340" height="340" viewBox="0 0 100 100" class="illustration-img">
      <defs>
        <linearGradient id="neonGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff3b3b" />
          <stop offset="100%" stop-color="#8b0000" />
        </linearGradient>
        <filter id="svgGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <!-- Circular Background Grid -->
      <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,59,59,0.06)" stroke-width="1" />
      <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(255,59,59,0.08)" stroke-width="0.8" />
      <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(255,59,59,0.1)" stroke-width="0.6" />
      
      <!-- Axis Lines -->
      <line x1="15" y1="80" x2="85" y2="80" stroke="rgba(255,59,59,0.2)" stroke-width="1" />
      <line x1="15" y1="15" x2="15" y2="80" stroke="rgba(255,59,59,0.2)" stroke-width="1" />
      
      <!-- Growing Path -->
      <path d="M 15 75 Q 30 70 45 45 T 75 25" fill="none" stroke="url(#neonGlow)" stroke-width="2.5" filter="url(#svgGlow)" />
      
      <!-- Chart Dots -->
      <circle cx="15" cy="75" r="1.8" fill="#ff3b3b" />
      <circle cx="35" cy="65" r="1.8" fill="#ff3b3b" />
      <circle cx="52" cy="42" r="1.8" fill="#ff3b3b" />
      <circle cx="75" cy="25" r="2.5" fill="#ffffff" filter="url(#svgGlow)" />
      
      <!-- Digital Accents -->
      <rect x="70" y="20" width="10" height="4" rx="1" fill="rgba(255,59,59,0.2)" />
    </svg>
  `;
}

function renderLandingPreviewChart() {
  const chartBox = document.getElementById('previewSvgChart');
  if (!chartBox) return;

  chartBox.innerHTML = `
    <svg viewBox="0 0 500 240" class="svg-chart-container">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(255, 59, 59, 0.25)" />
          <stop offset="100%" stop-color="rgba(255, 59, 59, 0)" />
        </linearGradient>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8b0000" />
          <stop offset="50%" stop-color="#ff3b3b" />
          <stop offset="100%" stop-color="#ff8b8b" />
        </linearGradient>
        <filter id="shadowGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      <!-- Grid Lines -->
      <line x1="40" y1="30" x2="480" y2="30" stroke="rgba(255, 255, 255, 0.03)" stroke-width="1" />
      <line x1="40" y1="90" x2="480" y2="90" stroke="rgba(255, 255, 255, 0.03)" stroke-width="1" />
      <line x1="40" y1="150" x2="480" y2="150" stroke="rgba(255, 255, 255, 0.03)" stroke-width="1" />
      <line x1="40" y1="210" x2="480" y2="210" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />
      
      <!-- Chart Area Fill -->
      <path d="M 40 210 L 40 180 Q 110 160 180 120 T 320 80 Q 390 120 480 60 L 480 210 Z" fill="url(#areaGrad)" />
      
      <!-- Chart Stroke Line -->
      <path d="M 40 180 Q 110 160 180 120 T 320 80 Q 390 120 480 60" fill="none" stroke="url(#lineGrad)" stroke-width="3" filter="url(#shadowGlow)" class="svg-chart-path" />
      
      <!-- Text Labels -->
      <text x="40" y="230" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">Jan</text>
      <text x="128" y="230" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">Feb</text>
      <text x="216" y="230" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">Mar</text>
      <text x="304" y="230" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">Apr</text>
      <text x="392" y="230" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">May</text>
      <text x="460" y="230" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">Jun</text>

      <text x="15" y="34" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">50k</text>
      <text x="15" y="94" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">30k</text>
      <text x="15" y="154" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">10k</text>
      <text x="20" y="214" fill="#606070" font-size="10" font-family="Plus Jakarta Sans">0</text>
    </svg>
  `;
}

// UI Modals System
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('active');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

// Toast System
function showToast(title, desc, type = 'default') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `alert-toast ${type}`;
  
  let icon = `
    <svg class="toast-icon" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
    </svg>
  `;
  if (type === 'success') {
    icon = `
      <svg class="toast-icon" viewBox="0 0 24 24">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
      </svg>
    `;
  }
  
  toast.innerHTML = `
    ${icon}
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-desc">${desc}</div>
    </div>
    <button class="toast-close">&times;</button>
  `;
  
  container.appendChild(toast);
  
  // Close handler
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.style.animation = 'fadeIn 0.2s reverse forwards';
    setTimeout(() => toast.remove(), 200);
  });
  
  // Auto-remove after 5s
  setTimeout(() => {
    if (toast.parentNode) {
      toast.style.animation = 'fadeIn 0.2s reverse forwards';
      setTimeout(() => toast.remove(), 200);
    }
  }, 5000);
}

// Hook Event Listeners
function setupEventListeners() {
  // Navigation trigger to open Web App modal
  document.getElementById('navStartBtn').addEventListener('click', () => triggerAppOpen());
  document.getElementById('heroStartBtn').addEventListener('click', () => triggerAppOpen());
  document.getElementById('heroDemoBtn').addEventListener('click', () => loginDemoUser());
  document.getElementById('ctaStartBtn').addEventListener('click', () => triggerAppOpen());
  
  // App close button
  document.getElementById('closeAppBtn').addEventListener('click', () => {
    closeModal('appFullscreenModal');
  });

  // Auth form triggers
  document.getElementById('authToggleBtn').addEventListener('click', () => toggleAuthForm());
  document.getElementById('authSubmitBtn').addEventListener('click', (e) => {
    e.preventDefault();
    handleAuthSubmit();
  });

  // Sidebar navigation
  const sidebarLinks = document.querySelectorAll('.sidebar-menu-item a');
  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = e.currentTarget.getAttribute('data-tab');
      switchTab(tab);
    });
  });

  // Logout button
  document.getElementById('logoutBtn').addEventListener('click', () => logout());

  // Add transaction trigger
  document.getElementById('addTransBtn').addEventListener('click', () => {
    document.getElementById('transModalTitle').innerText = 'Add Transaction';
    document.getElementById('transId').value = '';
    document.getElementById('transForm').reset();
    document.getElementById('transDate').value = new Date().toISOString().split('T')[0];
    openModal('transactionModal');
  });

  // Save Transaction
  document.getElementById('saveTransBtn').addEventListener('click', (e) => {
    e.preventDefault();
    saveTransaction();
  });

  // Close modals
  const closeButtons = document.querySelectorAll('.modal-close-btn');
  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('active');
    });
  });

  // Add Budget trigger
  document.getElementById('addBudgetBtn').addEventListener('click', () => {
    document.getElementById('budgetForm').reset();
    openModal('budgetModal');
  });

  // Save Budget
  document.getElementById('saveBudgetBtn').addEventListener('click', (e) => {
    e.preventDefault();
    saveBudget();
  });

  // Add Savings Goal trigger
  document.getElementById('addGoalBtn').addEventListener('click', () => {
    document.getElementById('goalForm').reset();
    openModal('goalModal');
  });

  // Save Savings Goal
  document.getElementById('saveGoalBtn').addEventListener('click', (e) => {
    e.preventDefault();
    saveSavingsGoal();
  });

  // Save Savings Contribution
  document.getElementById('saveContributionBtn').addEventListener('click', (e) => {
    e.preventDefault();
    saveSavingsContribution();
  });

  // Filter Transactions on change
  document.getElementById('filterType').addEventListener('change', () => renderTransactionsTabList());
  document.getElementById('filterCategory').addEventListener('change', () => renderTransactionsTabList());
  
  // Export Transactions button
  document.getElementById('exportBtn').addEventListener('click', () => exportTransactions());

  // Voice Welcome replay button
  const headerVoiceBtn = document.getElementById('headerVoiceBtn');
  if (headerVoiceBtn) {
    headerVoiceBtn.addEventListener('click', () => triggerVoiceWelcome(true));
  }

  // Chatbot Widget Toggle
  const chatToggleBtn = document.getElementById('chatToggleBtn');
  const chatCard = document.getElementById('chatCard');
  const closeChatBtn = document.getElementById('closeChatBtn');
  const chatUnreadBadge = document.getElementById('chatUnreadBadge');

  if (chatToggleBtn && chatCard) {
    chatToggleBtn.addEventListener('click', () => {
      chatCard.classList.toggle('active');
      if (chatCard.classList.contains('active')) {
        if (chatUnreadBadge) chatUnreadBadge.style.display = 'none';
        document.getElementById('chatInput').focus();
      }
    });
  }

  if (closeChatBtn && chatCard) {
    closeChatBtn.addEventListener('click', () => {
      chatCard.classList.remove('active');
    });
  }

  // Chatbot Send Input
  const chatForm = document.getElementById('chatForm');
  if (chatForm) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleChatSubmit();
    });
  }

  // Suggestion Bubbles click handler
  const suggestionBubbles = document.querySelectorAll('.suggestion-bubble');
  suggestionBubbles.forEach(bubble => {
    bubble.addEventListener('click', () => {
      const query = bubble.getAttribute('data-query');
      handleSuggestionClick(query);
    });
  });
}

// Authentication Logic
function triggerAppOpen() {
  if (state.currentUser) {
    openModal('appFullscreenModal');
    switchTab('overview');
  } else {
    // Show auth screen
    document.getElementById('authView').style.display = 'flex';
    document.getElementById('appMainLayout').style.display = 'none';
    openModal('appFullscreenModal');
  }
}

function checkAuthSession() {
  const activeUser = localStorage.getItem('rl_session');
  if (activeUser) {
    state.currentUser = JSON.parse(activeUser);
    loadUserData();
    updateUserInterface();
    // Warm welcome voice greeting on startup
    setTimeout(() => {
      triggerVoiceWelcome(false);
    }, 1500);
  }
}

function toggleAuthForm() {
  const toggleLink = document.getElementById('authToggleBtn');
  const title = document.getElementById('authFormTitle');
  const submitBtn = document.getElementById('authSubmitBtn');
  const nameGroup = document.getElementById('authNameGroup');
  
  if (toggleLink.getAttribute('data-mode') === 'login') {
    // Switch to Register Mode
    toggleLink.setAttribute('data-mode', 'register');
    toggleLink.innerText = 'Login here';
    title.innerText = 'Join RedLedger';
    submitBtn.innerText = 'Register Account';
    nameGroup.style.display = 'block';
  } else {
    // Switch to Login Mode
    toggleLink.setAttribute('data-mode', 'login');
    toggleLink.innerText = 'Register here';
    title.innerText = 'Access RedLedger';
    submitBtn.innerText = 'Sign In';
    nameGroup.style.display = 'none';
  }
}

function handleAuthSubmit() {
  const toggleLink = document.getElementById('authToggleBtn');
  const mode = toggleLink.getAttribute('data-mode');
  const emailInput = document.getElementById('authEmail').value.trim();
  const passwordInput = document.getElementById('authPassword').value.trim();
  const nameInput = document.getElementById('authName').value.trim();
  
  if (!emailInput || !passwordInput) {
    showToast('Invalid Fields', 'Please fill in all email and password fields.', 'warning');
    return;
  }
  
  if (mode === 'register') {
    if (!nameInput) {
      showToast('Name Required', 'Please provide your name to register.', 'warning');
      return;
    }
    
    // Check if user exists
    const userExists = state.users.find(u => u.email.toLowerCase() === emailInput.toLowerCase());
    if (userExists) {
      showToast('Registration Error', 'An account with this email already exists.', 'warning');
      return;
    }
    
    const newUser = { name: nameInput, email: emailInput, password: passwordInput };
    state.users.push(newUser);
    localStorage.setItem('rl_users', JSON.stringify(state.users));
    
    // Set Session
    setSession(newUser);
    initializeNewUserData();
    showToast('Welcome!', `Welcome to RedLedger, ${newUser.name}!`, 'success');
  } else {
    // Login Mode
    const user = state.users.find(u => u.email.toLowerCase() === emailInput.toLowerCase() && u.password === passwordInput);
    if (!user) {
      showToast('Login Failed', 'Invalid email or password. Hint: abc@gmail.com / 123', 'warning');
      return;
    }
    
    setSession(user);
    loadUserData();
    showToast('Welcome Back', `Glad to see you again, ${user.name}!`, 'success');
  }
  
  updateUserInterface();
  switchTab('overview');
  triggerVoiceWelcome(false);
}

function loginDemoUser() {
  const demo = state.users.find(u => u.email === DEMO_USER.email) || DEMO_USER;
  setSession(demo);
  
  // Set default data for demo user if they don't have it
  const key = `rl_data_${demo.email}`;
  const data = localStorage.getItem(key);
  if (!data) {
    const defaultData = {
      transactions: SAMPLE_TRANSACTIONS,
      budgets: SAMPLE_BUDGETS,
      savingsGoals: SAMPLE_SAVINGS_GOALS
    };
    localStorage.setItem(key, JSON.stringify(defaultData));
  }
  
  loadUserData();
  updateUserInterface();
  triggerAppOpen();
  triggerVoiceWelcome(false);
}

function setSession(user) {
  state.currentUser = user;
  localStorage.setItem('rl_session', JSON.stringify(user));
}

function logout() {
  state.currentUser = null;
  localStorage.removeItem('rl_session');
  document.getElementById('authView').style.display = 'flex';
  document.getElementById('appMainLayout').style.display = 'none';
  showToast('Logged Out', 'You have successfully signed out.', 'default');
}

// User-Specific Data Loading and Management
function loadUserData() {
  if (!state.currentUser) return;
  const key = `rl_data_${state.currentUser.email}`;
  const data = localStorage.getItem(key);
  if (data) {
    const parsed = JSON.parse(data);
    state.transactions = parsed.transactions || [];
    state.budgets = parsed.budgets || {};
    state.savingsGoals = parsed.savingsGoals || [];
  } else {
    state.transactions = [];
    state.budgets = {};
    state.savingsGoals = [];
  }
}

function saveUserDataToStorage() {
  if (!state.currentUser) return;
  const key = `rl_data_${state.currentUser.email}`;
  const payload = {
    transactions: state.transactions,
    budgets: state.budgets,
    savingsGoals: state.savingsGoals
  };
  localStorage.setItem(key, JSON.stringify(payload));
}

function initializeNewUserData() {
  state.transactions = [];
  state.budgets = {};
  state.savingsGoals = [];
  saveUserDataToStorage();
}

function updateUserInterface() {
  // Update auth navigation state
  const navBtn = document.getElementById('navStartBtn');
  const userAvatar = document.getElementById('sidebarUserAvatar');
  const userName = document.getElementById('sidebarUserName');
  const userEmail = document.getElementById('sidebarUserEmail');
  
  if (state.currentUser) {
    navBtn.innerText = 'Open Dashboard';
    userAvatar.innerText = state.currentUser.name.charAt(0).toUpperCase();
    userName.innerText = state.currentUser.name;
    userEmail.innerText = state.currentUser.email;
    
    // Toggle main app views
    document.getElementById('authView').style.display = 'none';
    document.getElementById('appMainLayout').style.display = 'grid';
  } else {
    navBtn.innerText = 'Get Started';
  }
}

// Switching View Tabs
function switchTab(tabName) {
  state.activeTab = tabName;
  
  // Update sidebar active classes
  const menuItems = document.querySelectorAll('.sidebar-menu-item');
  menuItems.forEach(item => {
    const link = item.querySelector('a');
    if (link.getAttribute('data-tab') === tabName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
  
  // Show active screen
  const screens = document.querySelectorAll('.app-screen');
  screens.forEach(screen => {
    if (screen.id === `${tabName}Screen`) {
      screen.classList.add('active');
    } else {
      screen.classList.remove('active');
    }
  });
  
  // Render views depending on tab
  renderTabData(tabName);
}

function renderTabData(tabName) {
  switch (tabName) {
    case 'overview':
      renderOverviewTab();
      break;
    case 'transactions':
      renderTransactionsTab();
      break;
    case 'budgets':
      renderBudgetsTab();
      break;
    case 'savings':
      renderSavingsTab();
      break;
    case 'insights':
      renderInsightsTab();
      break;
  }
}

// Render Overview Tab
function renderOverviewTab() {
  // Compute KPI values
  let totalIncome = 0;
  let totalExpense = 0;
  
  state.transactions.forEach(t => {
    if (t.type === 'income') totalIncome += t.amount;
    else totalExpense += t.amount;
  });
  
  const balance = totalIncome - totalExpense;
  
  // Render KPIs with count-up animation simulation
  document.getElementById('totalIncomeVal').innerText = formatCurrency(totalIncome);
  document.getElementById('totalExpenseVal').innerText = formatCurrency(totalExpense);
  
  const balanceEl = document.getElementById('totalBalanceVal');
  balanceEl.innerText = formatCurrency(balance);
  if (balance < 0) {
    balanceEl.style.color = '#ff3b3b';
  } else {
    balanceEl.style.color = '#ffffff';
  }
  
  // Render Recent Transactions (Limit to 5)
  renderRecentTransactions();
  
  // Render Budgets Progress Summary (Limit to 3)
  renderBudgetSummaries();
  
  // Render Dynamic Chart
  renderOverviewChart();
  
  // Check Alerts
  checkCategoryBudgetLimits();
}

// Helper: Format Currency in Rupees
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

function renderRecentTransactions() {
  const container = document.getElementById('recentTransactionsBody');
  if (!container) return;
  
  const sorted = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  const recent = sorted.slice(0, 5);
  
  if (recent.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">
          <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm0-4H7V7h10v2zm0 8H7v-2h10v2z"/></svg>
          <p>No transactions found. Add income or expenses to get started!</p>
        </td>
      </tr>
    `;
    return;
  }
  
  container.innerHTML = recent.map(t => `
    <tr>
      <td class="td-date">${formatDate(t.date)}</td>
      <td><strong>${escapeHtml(t.desc || t.category)}</strong></td>
      <td><span class="category-tag ${t.category}">${t.category}</span></td>
      <td><span class="amount-val ${t.type}">${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}</span></td>
      <td style="text-align: right;">
        <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
          <button class="btn-icon-only" onclick="editTransactionTrigger('${t.id}')">
            <svg style="width: 14px; height: 14px; fill: currentColor;" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
          </button>
          <button class="btn-icon-only delete" onclick="deleteTransactionTrigger('${t.id}')">
            <svg style="width: 14px; height: 14px; fill: currentColor;" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderBudgetSummaries() {
  const container = document.getElementById('budgetSummariesBody');
  if (!container) return;
  
  const categories = Object.keys(state.budgets);
  
  if (categories.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="padding: 1.5rem 0;">
        <p>No budgets set. Track target limits here!</p>
      </div>
    `;
    return;
  }
  
  // Compute total spent per category in current month
  const categorySpent = computeCategoryExpenses();
  
  container.innerHTML = categories.slice(0, 3).map(cat => {
    const limit = state.budgets[cat];
    const spent = categorySpent[cat] || 0;
    const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
    
    let barClass = '';
    if (percent >= 90) barClass = 'danger';
    else if (percent >= 75) barClass = 'warning';
    
    return `
      <div style="margin-bottom: 1rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.35rem;">
          <span style="text-transform: capitalize; font-weight: 600;">${cat}</span>
          <span style="color: var(--text-muted);">${formatCurrency(spent)} / <strong>${formatCurrency(limit)}</strong></span>
        </div>
        <div class="budget-bar-track">
          <div class="budget-bar-fill ${barClass}" style="width: ${percent}%;"></div>
        </div>
      </div>
    `;
  }).join('');
}

// Compute dynamic expenses per category (Helper)
function computeCategoryExpenses() {
  const categorySpent = {};
  state.transactions.forEach(t => {
    if (t.type === 'expense') {
      categorySpent[t.category] = (categorySpent[t.category] || 0) + t.amount;
    }
  });
  return categorySpent;
}

// Custom interactive SVG Chart Renderer
function renderOverviewChart() {
  const chartBox = document.getElementById('overviewMainChart');
  if (!chartBox) return;
  
  if (state.transactions.length === 0) {
    chartBox.innerHTML = `
      <div class="empty-state">
        <p>Add transactions to populate analytics chart.</p>
      </div>
    `;
    return;
  }
  
  // Process monthly income vs expense over last 6 months
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const data = {};
  
  // Fill default values for current + past 5 months
  const date = new Date();
  const activeMonths = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(date.getFullYear(), date.getMonth() - i, 1);
    const label = `${months[d.getMonth()]} ${d.getFullYear().toString().substring(2)}`;
    activeMonths.push({ label, month: d.getMonth(), year: d.getFullYear() });
    data[label] = { income: 0, expense: 0 };
  }
  
  state.transactions.forEach(t => {
    const tDate = new Date(t.date);
    const label = `${months[tDate.getMonth()]} ${tDate.getFullYear().toString().substring(2)}`;
    if (data[label]) {
      data[label][t.type] += t.amount;
    }
  });
  
  // Calculate SVG Points
  const maxVal = Math.max(...activeMonths.map(m => Math.max(data[m.label].income, data[m.label].expense, 10000))) * 1.1;
  const paddingX = 40;
  const paddingY = 30;
  const width = chartBox.clientWidth || 550;
  const height = 240;
  const stepX = (width - paddingX * 2) / 5;
  
  const incomePoints = [];
  const expensePoints = [];
  
  activeMonths.forEach((m, index) => {
    const x = paddingX + index * stepX;
    
    // Income height
    const incY = height - paddingY - (data[m.label].income / maxVal) * (height - paddingY * 2);
    incomePoints.push(`${x},${incY}`);
    
    // Expense height
    const expY = height - paddingY - (data[m.label].expense / maxVal) * (height - paddingY * 2);
    expensePoints.push(`${x},${expY}`);
  });
  
  const incPath = `M ${incomePoints.join(' L ')}`;
  const expPath = `M ${expensePoints.join(' L ')}`;
  
  const incArea = `${incPath} L ${paddingX + 5 * stepX},${height - paddingY} L ${paddingX},${height - paddingY} Z`;
  const expArea = `${expPath} L ${paddingX + 5 * stepX},${height - paddingY} L ${paddingX},${height - paddingY} Z`;
  
  // Grid values
  const midVal = maxVal / 2;
  const topVal = maxVal;
  
  chartBox.innerHTML = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <linearGradient id="incAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(0, 230, 118, 0.15)" />
          <stop offset="100%" stop-color="rgba(0, 230, 118, 0)" />
        </linearGradient>
        <linearGradient id="expAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(255, 59, 59, 0.15)" />
          <stop offset="100%" stop-color="rgba(255, 59, 59, 0)" />
        </linearGradient>
        <filter id="svgGlowInc">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="svgGlowExp">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      <!-- Grid Lines -->
      <line x1="${paddingX}" y1="${paddingY}" x2="${width - paddingX}" y2="${paddingY}" stroke="rgba(255, 255, 255, 0.02)" stroke-width="1" />
      <line x1="${paddingX}" y1="${(height - paddingY * 2) / 2 + paddingY}" x2="${width - paddingX}" y2="${(height - paddingY * 2) / 2 + paddingY}" stroke="rgba(255, 255, 255, 0.02)" stroke-width="1" />
      <line x1="${paddingX}" y1="${height - paddingY}" x2="${width - paddingX}" y2="${height - paddingY}" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />
      
      <!-- Areas -->
      <path d="${incArea}" fill="url(#incAreaGrad)" />
      <path d="${expArea}" fill="url(#expAreaGrad)" />
      
      <!-- Strokes -->
      <path d="${incPath}" fill="none" stroke="var(--green-success)" stroke-width="2" filter="url(#svgGlowInc)" />
      <path d="${expPath}" fill="none" stroke="var(--primary-red)" stroke-width="2" filter="url(#svgGlowExp)" />
      
      <!-- Interactive Dots and Tooltips -->
      ${activeMonths.map((m, idx) => {
        const x = paddingX + idx * stepX;
        const incY = height - paddingY - (data[m.label].income / maxVal) * (height - paddingY * 2);
        const expY = height - paddingY - (data[m.label].expense / maxVal) * (height - paddingY * 2);
        
        return `
          <!-- Income Nodes -->
          <circle cx="${x}" cy="${incY}" r="4" fill="var(--green-success)" stroke="#0c0c0e" stroke-width="1.5" style="cursor: pointer;" onclick="showChartValue('${m.label}', 'Income', ${data[m.label].income})"/>
          <!-- Expense Nodes -->
          <circle cx="${x}" cy="${expY}" r="4" fill="var(--primary-red)" stroke="#0c0c0e" stroke-width="1.5" style="cursor: pointer;" onclick="showChartValue('${m.label}', 'Expense', ${data[m.label].expense})"/>
          <!-- Text Labels -->
          <text x="${x}" y="${height - 10}" fill="var(--text-muted)" font-size="9" text-anchor="middle" font-family="Plus Jakarta Sans">${m.label}</text>
        `;
      }).join('')}
      
      <!-- Value Labels -->
      <text x="${paddingX - 10}" y="${paddingY + 3}" fill="var(--text-dim)" font-size="9" text-anchor="end">${formatCompact(topVal)}</text>
      <text x="${paddingX - 10}" y="${(height - paddingY * 2) / 2 + paddingY + 3}" fill="var(--text-dim)" font-size="9" text-anchor="end">${formatCompact(midVal)}</text>
      <text x="${paddingX - 10}" y="${height - paddingY + 3}" fill="var(--text-dim)" font-size="9" text-anchor="end">0</text>
    </svg>
  `;
}

function formatCompact(val) {
  if (val >= 100000) return (val / 100000).toFixed(1) + 'L';
  if (val >= 1000) return (val / 1000).toFixed(0) + 'k';
  return val;
}

window.showChartValue = function(month, type, amount) {
  showToast(`${month} - ${type}`, `Amount: ${formatCurrency(amount)}`, type === 'Income' ? 'success' : 'default');
};

// Render Transactions Tab Screen
function renderTransactionsTab() {
  // Reset fields
  const cats = ['food', 'travel', 'shopping', 'bills', 'salary', 'investments', 'others'];
  const filterCat = document.getElementById('filterCategory');
  
  if (filterCat.options.length <= 1) {
    filterCat.innerHTML = '<option value="all">All Categories</option>' + 
      cats.map(c => `<option value="${c}">${c.toUpperCase()}</option>`).join('');
  }
  
  renderTransactionsTabList();
}

function renderTransactionsTabList() {
  const container = document.getElementById('transactionsTabBody');
  if (!container) return;
  
  const filterType = document.getElementById('filterType').value;
  const filterCat = document.getElementById('filterCategory').value;
  
  let list = [...state.transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  if (filterType !== 'all') {
    list = list.filter(t => t.type === filterType);
  }
  
  if (filterCat !== 'all') {
    list = list.filter(t => t.category === filterCat);
  }
  
  if (list.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">
          <svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm0-4H7V7h10v2zm0 8H7v-2h10v2z"/></svg>
          <p>No transactions match the selected filters.</p>
        </td>
      </tr>
    `;
    return;
  }
  
  container.innerHTML = list.map(t => `
    <tr>
      <td class="td-date">${formatDate(t.date)}</td>
      <td><strong>${escapeHtml(t.desc || t.category)}</strong></td>
      <td><span class="category-tag ${t.category}">${t.category}</span></td>
      <td><span class="amount-val ${t.type}">${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}</span></td>
      <td style="text-align: right;">
        <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
          <button class="btn-icon-only" onclick="editTransactionTrigger('${t.id}')">
            <svg style="width: 14px; height: 14px; fill: currentColor;" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
          </button>
          <button class="btn-icon-only delete" onclick="deleteTransactionTrigger('${t.id}')">
            <svg style="width: 14px; height: 14px; fill: currentColor;" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

// Transaction CRUD Handlers
function saveTransaction() {
  const id = document.getElementById('transId').value;
  const desc = document.getElementById('transDesc').value.trim();
  const type = document.getElementById('transType').value;
  const category = document.getElementById('transCategory').value;
  const amount = parseFloat(document.getElementById('transAmount').value);
  const date = document.getElementById('transDate').value;
  
  if (!desc || isNaN(amount) || amount <= 0 || !date) {
    showToast('Validation Error', 'Please complete all required transaction fields.', 'warning');
    return;
  }
  
  if (id) {
    // Edit Mode
    const index = state.transactions.findIndex(t => t.id === id);
    if (index !== -1) {
      state.transactions[index] = { id, type, category, amount, date, desc };
      showToast('Transaction Updated', 'Your changes have been saved successfully.', 'success');
    }
  } else {
    // Add Mode
    const newTrans = {
      id: 't_' + Date.now(),
      type,
      category,
      amount,
      date,
      desc
    };
    state.transactions.push(newTrans);
    showToast('Transaction Added', `${type === 'income' ? 'Income' : 'Expense'} of ${formatCurrency(amount)} logged.`, 'success');
  }
  
  saveUserDataToStorage();
  closeModal('transactionModal');
  renderTabData(state.activeTab);
  
  // If we are in overview, also triggers limit budget checks
  if (state.activeTab === 'overview') {
    checkCategoryBudgetLimits();
  }
}

window.editTransactionTrigger = function(id) {
  const trans = state.transactions.find(t => t.id === id);
  if (!trans) return;
  
  document.getElementById('transModalTitle').innerText = 'Edit Transaction';
  document.getElementById('transId').value = trans.id;
  document.getElementById('transDesc').value = trans.desc;
  document.getElementById('transType').value = trans.type;
  document.getElementById('transCategory').value = trans.category;
  document.getElementById('transAmount').value = trans.amount;
  document.getElementById('transDate').value = trans.date;
  
  openModal('transactionModal');
};

window.deleteTransactionTrigger = function(id) {
  if (confirm('Are you sure you want to delete this transaction?')) {
    state.transactions = state.transactions.filter(t => t.id !== id);
    saveUserDataToStorage();
    renderTabData(state.activeTab);
    showToast('Deleted', 'Transaction removed.', 'default');
  }
};

// Export transactions as CSV
function exportTransactions() {
  if (state.transactions.length === 0) {
    showToast('No Data', 'No transactions to export.', 'warning');
    return;
  }
  
  let csv = 'Date,Description,Category,Type,Amount (INR)\n';
  
  state.transactions.forEach(t => {
    csv += `"${t.date}","${t.desc.replace(/"/g, '""')}","${t.category}","${t.type}",${t.amount}\n`;
  });
  
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `redledger_report_${Date.now()}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showToast('Export Successful', 'Financial records downloaded in CSV format.', 'success');
}

// Render Budgets Tab Screen
function renderBudgetsTab() {
  const container = document.getElementById('budgetsGrid');
  if (!container) return;
  
  const categories = ['food', 'travel', 'shopping', 'bills', 'others'];
  const spentMap = computeCategoryExpenses();
  
  container.innerHTML = categories.map(cat => {
    const limit = state.budgets[cat] || 0;
    const spent = spentMap[cat] || 0;
    const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
    
    let barClass = '';
    if (percent >= 90) barClass = 'danger';
    else if (percent >= 75) barClass = 'warning';
    
    const limitSet = limit > 0;
    
    return `
      <div class="budget-card ${percent >= 90 ? 'alert-90' : ''}">
        <div class="budget-card-header">
          <h3 style="text-transform: capitalize;">${cat}</h3>
          <span class="category-tag ${cat}">${cat}</span>
        </div>
        
        ${limitSet ? `
          <div style="margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem;">
              <span>Spent: <strong>${formatCurrency(spent)}</strong></span>
              <span>Limit: <strong>${formatCurrency(limit)}</strong></span>
            </div>
            <div class="budget-bar-track">
              <div class="budget-bar-fill ${barClass}" style="width: ${percent}%;"></div>
            </div>
            <div class="budget-status-text">
              <span>Progress</span>
              <span style="color: ${percent >= 90 ? 'var(--primary-red)' : 'var(--text-muted)'}; font-weight: 700;">${percent.toFixed(0)}% Used</span>
            </div>
          </div>
          <div class="budget-action-btn-row">
            <button class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;" onclick="editBudgetTrigger('${cat}', ${limit})">Modify</button>
            <button class="btn btn-dark" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; border-color: rgba(255,59,59,0.2);" onclick="deleteBudgetTrigger('${cat}')">Remove</button>
          </div>
        ` : `
          <div style="text-align: center; padding: 1.5rem 0; color: var(--text-muted);">
            <p style="font-size: 0.85rem; margin-bottom: 1rem;">No budget limit defined for this category.</p>
            <button class="btn btn-outline" style="padding: 0.4rem 1rem; font-size: 0.8rem;" onclick="editBudgetTrigger('${cat}', 0)">Set Limit</button>
          </div>
        `}
      </div>
    `;
  }).join('');
}

function saveBudget() {
  const category = document.getElementById('budgetCategory').value;
  const limit = parseFloat(document.getElementById('budgetAmount').value);
  
  if (isNaN(limit) || limit <= 0) {
    showToast('Invalid Amount', 'Please input a valid budget limit.', 'warning');
    return;
  }
  
  state.budgets[category] = limit;
  saveUserDataToStorage();
  closeModal('budgetModal');
  renderBudgetsTab();
  showToast('Budget Configured', `${category.toUpperCase()} budget limit set to ${formatCurrency(limit)}.`, 'success');
}

window.editBudgetTrigger = function(cat, amount) {
  document.getElementById('budgetCategory').value = cat;
  document.getElementById('budgetAmount').value = amount > 0 ? amount : '';
  openModal('budgetModal');
};

window.deleteBudgetTrigger = function(cat) {
  if (confirm(`Remove budget limit for ${cat}?`)) {
    delete state.budgets[cat];
    saveUserDataToStorage();
    renderBudgetsTab();
    showToast('Budget Deleted', `Target budget for ${cat} has been cleared.`, 'default');
  }
};

// Check and trigger active warnings for budgets (>90%)
function checkCategoryBudgetLimits() {
  const spentMap = computeCategoryExpenses();
  Object.keys(state.budgets).forEach(cat => {
    const limit = state.budgets[cat];
    const spent = spentMap[cat] || 0;
    if (limit > 0 && spent >= limit * 0.9) {
      const pct = (spent / limit) * 100;
      showToast(
        'Budget Alert Escalation', 
        `You have consumed ${pct.toFixed(0)}% of your ${cat.toUpperCase()} budget (${formatCurrency(spent)}/${formatCurrency(limit)}).`, 
        'warning'
      );
    }
  });
}

// Render Savings Goals Tab Screen
function renderSavingsTab() {
  const container = document.getElementById('savingsGrid');
  if (!container) return;
  
  if (state.savingsGoals.length === 0) {
    container.innerHTML = `
      <div class="goal-card" style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem;">
        <svg style="width: 48px; height: 48px; fill: var(--text-dim); margin-bottom: 1rem;" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>
        <h3>No Savings Goals Configured</h3>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Create a target (e.g. laptop, car, vacation) to track progress.</p>
        <button class="btn btn-primary" onclick="openModal('goalModal')">Create First Goal</button>
      </div>
    `;
    return;
  }
  
  container.innerHTML = state.savingsGoals.map(goal => {
    const percent = Math.min((goal.current / goal.target) * 100, 100);
    
    return `
      <div class="goal-card">
        <div class="goal-header">
          <div class="goal-title-wrapper">
            <div class="goal-icon-circle">
              <svg style="width: 18px; height: 18px; fill: currentColor;" viewBox="0 0 24 24"><path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>
            </div>
            <div class="goal-name">${escapeHtml(goal.name)}</div>
          </div>
          <div class="goal-percent-text">${percent.toFixed(0)}%</div>
        </div>
        
        <div class="goal-progress-track">
          <div class="goal-progress-fill" style="width: ${percent}%;"></div>
        </div>
        
        <div class="goal-amounts" style="margin-bottom: 1.5rem;">
          <span>Saved: <strong>${formatCurrency(goal.current)}</strong></span>
          <span>Target: <strong>${formatCurrency(goal.target)}</strong></span>
        </div>
        
        <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
          <button class="btn btn-outline" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;" onclick="addSavingsTrigger('${goal.id}')">Add Funds</button>
          <button class="btn btn-dark" style="padding: 0.4rem 0.8rem; font-size: 0.8rem; border-color: rgba(255,59,59,0.25);" onclick="deleteGoalTrigger('${goal.id}')">Delete</button>
        </div>
      </div>
    `;
  }).join('');
}

function saveSavingsGoal() {
  const name = document.getElementById('goalName').value.trim();
  const target = parseFloat(document.getElementById('goalTarget').value);
  const current = parseFloat(document.getElementById('goalCurrent').value) || 0;
  
  if (!name || isNaN(target) || target <= 0) {
    showToast('Validation Error', 'Goal target and name are required.', 'warning');
    return;
  }
  
  const newGoal = {
    id: 'g_' + Date.now(),
    name,
    target,
    current: Math.min(current, target)
  };
  
  state.savingsGoals.push(newGoal);
  saveUserDataToStorage();
  closeModal('goalModal');
  renderSavingsTab();
  showToast('Savings Goal Set', `Created goal "${name}" with target ${formatCurrency(target)}.`, 'success');
}

window.addSavingsTrigger = function(id) {
  const goal = state.savingsGoals.find(g => g.id === id);
  if (!goal) return;
  
  document.getElementById('contribGoalId').value = goal.id;
  document.getElementById('contribGoalName').innerText = goal.name;
  document.getElementById('contribAmount').value = '';
  
  openModal('contribModal');
};

function saveSavingsContribution() {
  const id = document.getElementById('contribGoalId').value;
  const amount = parseFloat(document.getElementById('contribAmount').value);
  
  if (isNaN(amount) || amount <= 0) {
    showToast('Validation Error', 'Invalid contribution amount.', 'warning');
    return;
  }
  
  const goal = state.savingsGoals.find(g => g.id === id);
  if (goal) {
    goal.current = Math.min(goal.current + amount, goal.target);
    saveUserDataToStorage();
    closeModal('contribModal');
    renderSavingsTab();
    showToast('Contribution Added', `Contributed ${formatCurrency(amount)} to "${goal.name}".`, 'success');
  }
}

window.deleteGoalTrigger = function(id) {
  if (confirm('Are you sure you want to delete this savings goal?')) {
    state.savingsGoals = state.savingsGoals.filter(g => g.id !== id);
    saveUserDataToStorage();
    renderSavingsTab();
    showToast('Savings Goal Removed', 'Savings tracker deleted.', 'default');
  }
};

// Render AI Insights Tab Screen
function renderInsightsTab() {
  const container = document.getElementById('insightsGrid');
  if (!container) return;
  
  const recommendationsBox = document.getElementById('aiRecommendationsList');
  if (!recommendationsBox) return;
  
  // Compute analytics insight items dynamically
  let totalIncome = 0;
  let totalExpense = 0;
  
  state.transactions.forEach(t => {
    if (t.type === 'income') totalIncome += t.amount;
    else totalExpense += t.amount;
  });
  
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;
  const spentMap = computeCategoryExpenses();
  
  // Generate dynamic recommendation rules
  const list = [];
  
  // Insight 1: Savings Rate Rating
  if (savingsRate >= 30) {
    list.push({
      type: 'saving-card',
      iconClass: 'saving-icon',
      iconSvg: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/></svg>',
      title: 'Excellent Savings Rate',
      desc: `Your savings rate is ${savingsRate.toFixed(1)}% of your income. You are in the top tier of financial wellness!`
    });
  } else if (savingsRate > 0 && savingsRate < 15) {
    list.push({
      type: 'alert-card',
      iconClass: 'alert-icon',
      iconSvg: '<svg viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
      title: 'Low Savings Margin Alert',
      desc: `Your savings margin is only ${savingsRate.toFixed(1)}%. Consider analyzing your flexible category expenses (shopping, food) to free up an extra ₹2,000 this month.`
    });
  } else if (savingsRate <= 0 && totalIncome > 0) {
    list.push({
      type: 'alert-card',
      iconClass: 'alert-icon',
      iconSvg: '<svg viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
      title: 'Deficit Alert',
      desc: 'You are currently spending more than your income this month. We recommend disabling premium categories immediately and reviewing active subscriptions.'
    });
  }
  
  // Insight 2: Food spending rules
  const foodSpent = spentMap['food'] || 0;
  if (foodSpent > 1000) {
    const potentialSaving = foodSpent * 0.25;
    list.push({
      type: 'saving-card',
      iconClass: 'saving-icon',
      iconSvg: '<svg viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.22 19.58 10.57 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/></svg>',
      title: 'Food Spending Insights',
      desc: `Food spending represents ${formatCurrency(foodSpent)} this month. A 25% reduction in dining out could yield ₹${potentialSaving.toFixed(0)} in monthly savings.`
    });
  }
  
  // Insight 3: Budget check
  let budgetOvercount = 0;
  Object.keys(state.budgets).forEach(cat => {
    const limit = state.budgets[cat];
    const spent = spentMap[cat] || 0;
    if (spent > limit) budgetOvercount++;
  });
  
  if (budgetOvercount > 0) {
    list.push({
      type: 'alert-card',
      iconClass: 'alert-icon',
      iconSvg: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>',
      title: 'Exceeded Budgets Detected',
      desc: `You have surpassed your designated spending limits in ${budgetOvercount} categories. Budget revisions are highly advised.`
    });
  } else {
    list.push({
      type: 'info-card',
      iconClass: 'info-icon',
      iconSvg: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-4h-2V7h2v2z"/></svg>',
      title: 'Budget Alignment Stable',
      desc: 'All categorized expenses are currently trending within your set limits. Keep up the disciplined tracking!'
    });
  }
  
  recommendationsBox.innerHTML = list.map(item => `
    <div class="ai-rec-card ${item.type}">
      <div class="ai-rec-icon ${item.iconClass}">
        ${item.iconSvg}
      </div>
      <div class="ai-rec-body">
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    </div>
  `).join('');
  
  // Render details panel metrics
  document.getElementById('aiDetailSavingsRate').innerText = `${savingsRate.toFixed(0)}%`;
  document.getElementById('aiDetailActiveGoals').innerText = state.savingsGoals.length.toString();
  document.getElementById('aiDetailBudgetCount').innerText = Object.keys(state.budgets).length.toString();
}

// Global helper: formatDate
function formatDate(dateStr) {
  const d = new Date(dateStr);
  const options = { day: '2-digit', month: 'short' };
  return d.toLocaleDateString('en-IN', options);
}

// Global helper: Escape HTML to prevent XSS
function escapeHtml(text) {
  if (!text) return '';
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.toString().replace(/[&<>"']/g, m => map[m]);
}

// ==========================================
// AI CHATBOT & VOICE ASSISTANT LOGIC
// ==========================================

let isVoiceSpeaking = false;

function triggerVoiceWelcome(force = false) {
  if (!state.currentUser) return;
  
  if (!('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this browser.');
    return;
  }

  if (!force && sessionStorage.getItem('rl_welcomed')) {
    return;
  }

  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }

  const name = state.currentUser.name || 'Kiranmayi';
  
  let totalIncome = 0;
  let totalExpense = 0;
  state.transactions.forEach(t => {
    if (t.type === 'income') totalIncome += t.amount;
    else totalExpense += t.amount;
  });
  const balance = totalIncome - totalExpense;
  const activeGoals = state.savingsGoals.length;
  
  const text = `Hello ${name}! Welcome to RedLedger. Your current total balance is ${balance} rupees. You have ${activeGoals} active savings goals. Let's keep your budget on target today!`;
  
  const utterance = new SpeechSynthesisUtterance(text);
  
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(voice => voice.lang.includes('en') && (voice.name.includes('Google') || voice.name.includes('Microsoft') || voice.name.includes('Zira')));
  if (englishVoice) {
    utterance.voice = englishVoice;
  }
  
  utterance.rate = 1.05;
  utterance.pitch = 1.1;
  
  const voiceBtn = document.getElementById('headerVoiceBtn');
  
  utterance.onstart = () => {
    isVoiceSpeaking = true;
    if (voiceBtn) voiceBtn.classList.add('speaking');
  };
  
  utterance.onend = () => {
    isVoiceSpeaking = false;
    if (voiceBtn) voiceBtn.classList.remove('speaking');
    sessionStorage.setItem('rl_welcomed', 'true');
  };
  
  utterance.onerror = () => {
    isVoiceSpeaking = false;
    if (voiceBtn) voiceBtn.classList.remove('speaking');
  };

  window.speechSynthesis.speak(utterance);
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    // Voices loaded asynchronously
  };
}

function handleChatSubmit() {
  const inputEl = document.getElementById('chatInput');
  const query = inputEl.value.trim();
  if (!query) return;

  addChatMessage(query, 'outgoing');
  inputEl.value = '';

  setTimeout(() => {
    const reply = generateAIResponse(query);
    addChatMessage(reply, 'incoming');
  }, 600);
}

function handleSuggestionClick(query) {
  let text = '';
  switch(query) {
    case 'balance': text = 'Check my current balance'; break;
    case 'highest expense': text = 'Show my highest expense category'; break;
    case 'budget warning': text = 'Check for budget alerts'; break;
    case 'savings rate': text = 'Show savings progress'; break;
    case 'saving tips': text = 'Give me tips to save 20% of my salary'; break;
    default: text = query;
  }
  
  addChatMessage(text, 'outgoing');
  
  setTimeout(() => {
    const reply = generateAIResponse(query);
    addChatMessage(reply, 'incoming');
  }, 600);
}

function addChatMessage(text, sender) {
  const container = document.getElementById('chatMessages');
  if (!container) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${sender} animate-fade-in`;
  
  const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  
  msgDiv.innerHTML = `
    <div class="message-sender">${sender === 'incoming' ? 'RedLedger AI' : 'You'}</div>
    <div class="message-text">${escapeHtml(text)}</div>
    <div class="message-time">${time}</div>
  `;
  
  container.appendChild(msgDiv);
  container.scrollTop = container.scrollHeight;
}

function generateAIResponse(query) {
  if (!state.currentUser) {
    return "Please log in first to review ledger insights.";
  }

  const cleanQuery = query.toLowerCase();

  let totalIncome = 0;
  let totalExpense = 0;
  const categorySpent = {};
  
  state.transactions.forEach(t => {
    if (t.type === 'income') {
      totalIncome += t.amount;
    } else {
      totalExpense += t.amount;
      categorySpent[t.category] = (categorySpent[t.category] || 0) + t.amount;
    }
  });
  
  const balance = totalIncome - totalExpense;

  if (cleanQuery.includes('balance') || cleanQuery.includes('status') || cleanQuery === 'balance') {
    return `Your net balance is ${formatCurrency(balance)}. Total Income logged: ${formatCurrency(totalIncome)}. Total Expenses logged: ${formatCurrency(totalExpense)}.`;
  }

  if (cleanQuery.includes('highest expense') || cleanQuery.includes('spend most') || cleanQuery.includes('max spend')) {
    let maxCat = '';
    let maxAmt = 0;
    Object.keys(categorySpent).forEach(cat => {
      if (categorySpent[cat] > maxAmt) {
        maxAmt = categorySpent[cat];
        maxCat = cat;
      }
    });
    if (!maxCat) {
      return "You haven't logged any expenses yet! Use '+ Add Transaction' to start tracking your cash flow.";
    }
    return `Your highest spending category is "${maxCat.toUpperCase()}" with a total expenditure of ${formatCurrency(maxAmt)}.`;
  }

  if (cleanQuery.includes('budget') || cleanQuery.includes('alert') || cleanQuery.includes('warning') || cleanQuery.includes('limit')) {
    const activeBudgets = Object.keys(state.budgets);
    if (activeBudgets.length === 0) {
      return "You don't have any budgets set up yet. Go to 'Budgets Limit' in the sidebar to configure warning limits per category!";
    }
    
    let alertMsg = [];
    activeBudgets.forEach(cat => {
      const limit = state.budgets[cat];
      const spent = categorySpent[cat] || 0;
      const ratio = limit > 0 ? (spent / limit) : 0;
      if (ratio >= 1) {
        alertMsg.push(`⚠️ ${cat.toUpperCase()} has breached its limit! Spent ${formatCurrency(spent)} of ${formatCurrency(limit)}.`);
      } else if (ratio >= 0.9) {
        alertMsg.push(`⚠️ ${cat.toUpperCase()} has exceeded 90% usage! Spent ${formatCurrency(spent)} of ${formatCurrency(limit)}.`);
      }
    });

    if (alertMsg.length === 0) {
      return `All budgets are in excellent alignment! You have set budgets for: ${activeBudgets.map(b => b.toUpperCase()).join(', ')}. All expenses are well below limits.`;
    }
    return alertMsg.join("\n");
  }

  if (cleanQuery.includes('saving') || cleanQuery.includes('goal') || cleanQuery.includes('progress') || cleanQuery.includes('target')) {
    if (state.savingsGoals.length === 0) {
      return "No savings goals configured. You can set them up in the 'Savings Planner' screen to target products and log deposits.";
    }
    
    let goalsMsg = state.savingsGoals.map(g => {
      const pct = g.target > 0 ? ((g.current / g.target) * 100).toFixed(0) : 0;
      return `🎯 ${g.name}: ${pct}% completed (${formatCurrency(g.current)} saved of ${formatCurrency(g.target)}).`;
    }).join("\n");

    return `Here is your current savings progress:\n\n${goalsMsg}`;
  }

  if (cleanQuery.includes('tip') || cleanQuery.includes('save 20%') || cleanQuery.includes('how to save')) {
    return `Here are three AI-recommended financial rules to optimize your wealth margins:
1. 💸 50/30/20 Rule: Allocate 50% of income to Needs, 30% to Wants, and save 20% immediately on salary receipt.
2. 🚨 Limit Wants: Review your highest category (usually food/shopping) and reduce dining out by 15%. This alone saves an average of ₹2,500/month.
3. 📦 Automate Savings: Set up standing deposits to transfer savings targets directly when your salary hits.`;
  }

  if (cleanQuery.includes('hi') || cleanQuery.includes('hello') || cleanQuery.includes('hey')) {
    return `Hello! I am your RedLedger AI Advisor. How can I help you manage your wealth today? You can ask me to "check balance", "show highest expense", or "give savings tips".`;
  }

  return "I'm not sure how to answer that request. Try asking about your 'balance', 'highest expense', 'budgets', or 'savings progress'.";
}
