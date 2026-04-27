const pills = [];
const categories = [
  'Immune Support',
  'Sleep Aid',
  'Pain Relief',
  'Vitamin',
  'Energy',
  'Cognitive',
  'Digestive',
  'Heart Health',
  "Women's Health"
];
const benefitsMap = {
  'Immune Support': ['Strengthens immunity', 'Supports daily defense', 'Boosts recovery'],
  'Sleep Aid': ['Promotes restful sleep', 'Supports calm nights', 'Reduces waking'],
  'Pain Relief': ['Soothes aches', 'Eases tension', 'Fast-acting comfort'],
  'Vitamin': ['Daily nutrition boost', 'Supports healthy cells', 'Fill nutrient gaps'],
  'Energy': ['Sustained vitality', 'Reduces fatigue', 'Supports focus'],
  'Cognitive': ['Improves concentration', 'Supports memory', 'Enhances clarity'],
  'Digestive': ['Aids digestion', 'Supports gut balance', 'Reduces bloating'],
  'Heart Health': ['Supports cardiovascular health', 'Helps maintain circulation', 'Supports blood pressure'],
  "Women's Health": ['Hormonal balance support', 'Supports wellness cycles', 'Promotes vitality']
};
const adjectives = [
  'Vital', 'Pure', 'Max', 'Active', 'Ultra', 'Natural', 'Prime', 'Optima', 'Balance', 'Advance'
];
const names = [
  'Boost', 'Shield', 'Flow', 'Calm', 'Pulse', 'Renew', 'Harmony', 'Focus', 'Ease', 'Charge'
];

const productGrid = document.getElementById('product-grid');
const categoryFilter = document.getElementById('category-filter');
const searchInput = document.getElementById('search-input');
const loginModal = document.getElementById('login-modal');
const registerModal = document.getElementById('register-modal');
const openLogin = document.getElementById('open-login');
const openRegister = document.getElementById('open-register');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const contactForm = document.getElementById('contact-form');
const toast = document.getElementById('toast');
const detailPanel = document.getElementById('pill-detail-panel');
const closeDetail = document.getElementById('close-detail');
const detailName = document.getElementById('detail-name');
const detailCategory = document.getElementById('detail-category');
const detailSummary = document.getElementById('detail-summary');
const detailPrice = document.getElementById('detail-price');
const detailStock = document.getElementById('detail-stock');
const detailRating = document.getElementById('detail-rating');
const detailReviews = document.getElementById('detail-reviews');
const detailImage = document.getElementById('detail-image');
const detailPerformance = document.getElementById('detail-performance');
const detailBenefits = document.getElementById('detail-benefits');
const buyNow = document.getElementById('buy-now');
const addCart = document.getElementById('add-cart');
const refreshData = document.getElementById('refresh-data');

const session = {
  user: null,
  cart: []
};

function createPillName(index) {
  const prefix = adjectives[index % adjectives.length];
  const suffix = names[index % names.length];
  return `${prefix}${suffix} ${index + 1}`;
}

function randomFrom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generatePillImage(name, index) {
  const colors = ['#5f9cff', '#20c1ff', '#f59e0b', '#38bdf8', '#d946ef', '#22c55e'];
  const color = colors[index % colors.length];
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="${color}"/>
    </linearGradient>
  </defs>
  <rect width="480" height="320" rx="34" fill="url(#g)" />
  <circle cx="150" cy="160" r="90" fill="rgba(255,255,255,0.18)" />
  <circle cx="330" cy="160" r="90" fill="rgba(255,255,255,0.1)" />
  <path d="M160 90 C160 60 320 60 320 90 L320 230 C320 260 160 260 160 230 Z" fill="rgba(255,255,255,0.35)"/>
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, sans-serif" font-size="28" fill="#f8fafc">${name.split(' ')[0]}</text>
  <text x="50%" y="70%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" fill="#e2e8f0">Pill</text>
</svg>`;
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

function generatePills(count = 200) {
  const newPills = [];
  for (let i = 0; i < count; i += 1) {
    const category = randomFrom(categories);
    const name = createPillName(i);
    const price = (Math.random() * 38 + 12).toFixed(2);
    const benefits = benefitsMap[category].map((text, idx) => `${idx + 1}. ${text}`);
    const rating = (Math.random() * 1.5 + 4.2).toFixed(1);
    const reviews = Math.floor(Math.random() * 220 + 18);
    const stock = Math.random() > 0.15 ? 'In stock' : 'Low stock';
    const performance = {
      "Efficacy": Math.min(98, Math.floor(Math.random() * 25 + 72)),
      "Safety": Math.min(98, Math.floor(Math.random() * 24 + 70)),
      "Value": Math.min(98, Math.floor(Math.random() * 28 + 66))
    };
    newPills.push({
      id: i + 1,
      name,
      category,
      price,
      rating,
      reviews,
      stock,
      benefits,
      performance,
      image: generatePillImage(name, i),
      summary: `${name} is a premium ${category.toLowerCase()} formula designed for everyday wellness.`
    });
  }
  return newPills;
}

function renderCategories() {
  const uniqueCategories = Array.from(new Set(pills.map((pill) => pill.category))).sort();
  uniqueCategories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
}

function formatCurrency(value) {
  return `$${Number(value).toFixed(2)}`;
}

function createProductCard(pill) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${pill.image}" alt="${pill.name}" />
    <div class="product-meta">
      <span class="category-badge">${pill.category}</span>
      <span class="pill-tag">${pill.stock}</span>
    </div>
    <h3>${pill.name}</h3>
    <p>${pill.summary}</p>
    <div class="product-footer">
      <span class="price">${formatCurrency(pill.price)}</span>
      <button class="btn btn-primary" type="button" data-pill-id="${pill.id}">View</button>
    </div>
  `;
  card.querySelector('[data-pill-id]').addEventListener('click', () => openPillDetail(pill.id));
  return card;
}

function renderProducts(filter = {}) {
  const { search = '', category = 'all' } = filter;
  const query = search.trim().toLowerCase();
  const filtered = pills.filter((pill) => {
    const matchesCategory = category === 'all' || pill.category === category;
    const matchesSearch = [pill.name, pill.category, ...pill.benefits].some((value) => value.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = '';
  if (filtered.length === 0) {
    productGrid.innerHTML = '<p class="no-results">No pills match your search. Try another filter.</p>';
    return;
  }
  filtered.slice(0, 200).forEach((pill) => {
    productGrid.appendChild(createProductCard(pill));
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  window.setTimeout(() => {
    toast.classList.add('hidden');
  }, 2600);
}

function toggleModal(modal, show = true) {
  modal.classList.toggle('hidden', !show);
}

function openPillDetail(id) {
  const pill = pills.find((item) => item.id === id);
  if (!pill) return;
  detailName.textContent = pill.name;
  detailCategory.textContent = pill.category;
  detailSummary.textContent = pill.summary;
  detailPrice.textContent = formatCurrency(pill.price);
  detailStock.textContent = pill.stock;
  detailRating.textContent = `${pill.rating} ★`;
  detailReviews.textContent = `${pill.reviews} reviews`;
  detailImage.src = pill.image;
  detailPerformance.innerHTML = Object.entries(pill.performance)
    .map((entry) => `
      <div class="performance-bar">
        <strong>${entry[0]} — ${entry[1]}%</strong>
        <progress value="${entry[1]}" max="100"></progress>
      </div>
    `).join('');
  detailBenefits.innerHTML = pill.benefits.map((benefit) => `<p>• ${benefit}</p>`).join('');
  detailPanel.dataset.pillId = pill.id;
  detailPanel.classList.remove('hidden');
}

function closeDetailPanel() {
  detailPanel.classList.add('hidden');
}

function validateLoginForm({ email, password }) {
  return email.includes('@') && password.length >= 6;
}

function setUserSession(user) {
  session.user = user;
  localStorage.setItem('jonapharm-session', JSON.stringify(user));
  openLogin.textContent = `Logged in: ${user.name}`;
  openLogin.disabled = true;
}

function loadUserSession() {
  const stored = localStorage.getItem('jonapharm-session');
  if (!stored) return;
  try {
    const user = JSON.parse(stored);
    if (user?.email) {
      setUserSession(user);
    }
  } catch (error) {
    console.error(error);
  }
}

function handleLogin(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  if (!validateLoginForm({ email, password })) {
    showToast('Please enter a valid email and password with at least 6 characters.');
    return;
  }
  setUserSession({ name: email.split('@')[0], email });
  toggleModal(loginModal, false);
  showToast('Logged in successfully.');
}

function handleRegister(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value.trim();
  if (!name || !validateLoginForm({ email, password })) {
    showToast('Please complete the registration form with valid details.');
    return;
  }
  setUserSession({ name, email });
  toggleModal(registerModal, false);
  showToast('Account created and logged in.');
}

function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if (!name || !email || !message) {
    showToast('Please fill in your message before sending.');
    return;
  }
  form.reset();
  showToast('Thank you! Your message was sent.');
}

function handleBuyAction(type) {
  const pillId = Number(detailPanel.dataset.pillId);
  const pill = pills.find((item) => item.id === pillId);
  if (!pill) return;
  if (!session.user) {
    showToast('Log in first to complete a purchase.');
    toggleModal(loginModal, true);
    return;
  }
  if (type === 'buy') {
    showToast(`Purchase started for ${pill.name}. Thank you for choosing JonaPharm.`);
  } else {
    session.cart.push(pill);
    showToast(`${pill.name} added to your cart.`);
  }
}

function refreshDashboard() {
  showToast('Fresh catalog insights loaded.');
}

function initEvents() {
  openLogin.addEventListener('click', () => toggleModal(loginModal, true));
  openRegister.addEventListener('click', () => toggleModal(registerModal, true));
  showRegister.addEventListener('click', () => {
    toggleModal(loginModal, false);
    toggleModal(registerModal, true);
  });
  showLogin.addEventListener('click', () => {
    toggleModal(registerModal, false);
    toggleModal(loginModal, true);
  });
  loginForm.addEventListener('submit', handleLogin);
  registerForm.addEventListener('submit', handleRegister);
  contactForm.addEventListener('submit', handleContactSubmit);
  categoryFilter.addEventListener('change', () => renderProducts({ search: searchInput.value, category: categoryFilter.value }));
  searchInput.addEventListener('input', () => renderProducts({ search: searchInput.value, category: categoryFilter.value }));
  refreshData.addEventListener('click', refreshDashboard);
  closeDetail.addEventListener('click', closeDetailPanel);
  buyNow.addEventListener('click', () => handleBuyAction('buy'));
  addCart.addEventListener('click', () => handleBuyAction('cart'));
  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => {
    const modal = button.closest('.modal-overlay');
    if (modal) toggleModal(modal, false);
  }));
  window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal-overlay')) {
      toggleModal(event.target, false);
    }
  });
}

function bootApp() {
  pills.push(...generatePills(200));
  renderCategories();
  renderProducts({ search: '', category: 'all' });
  loadUserSession();
  initEvents();
}

bootApp();
