/**
 * ============================================================
 *  واجهة التطبيق (App)
 * ============================================================
 *  الملف ده مسؤول عن حاجتين بس:
 *    ١. يعرض البيانات اللي جاية من الـ api على الشاشة
 *    ٢. يسمع لحركة المستخدم (ضغط، كتابة، فلترة) وينادي الـ api
 *
 *  مفيش أي حساب للإجمالي أو قواعد للحالات هنا — ده شغل السيرفر.
 */

/* ----------------------- أدوات مساعدة ----------------------- */

const STATUS_LABELS = {
  new: 'جديد',
  in_progress: 'قيد التنفيذ',
  ready: 'جاهز للتسليم',
  delivered: 'مسلّم',
  cancelled: 'ملغي'
};

const STATUS_ORDER = ['new', 'in_progress', 'ready', 'delivered', 'cancelled'];

const STATUS_FLOW = {
  new: ['in_progress', 'cancelled'],
  in_progress: ['ready', 'cancelled'],
  ready: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: []
};

const money = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const dateFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' });
const longDateFmt = new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

const formatMoney = (value) => `${money.format(Number(value) || 0)} ج.م`;
const formatDate = (value) => (value ? dateFmt.format(new Date(value)) : '—');

/** حماية بسيطة: أي نص جاي من المستخدم ما يتفسّرش كـ HTML */
function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ------------------------- حالة الواجهة ------------------------- */

const state = {
  view: 'dashboard',
  filters: { status: 'all', q: '' },
  orders: [],
  customers: [],
  stats: null
};

const el = {
  views: {
    dashboard: document.getElementById('view-dashboard'),
    orders: document.getElementById('view-orders'),
    customers: document.getElementById('view-customers')
  },
  tabs: document.getElementById('tabs'),
  kpis: document.getElementById('kpis'),
  recentBody: document.querySelector('#recentTable tbody'),
  categoryBars: document.getElementById('categoryBars'),
  ordersBody: document.querySelector('#ordersTable tbody'),
  ordersEmpty: document.getElementById('ordersEmpty'),
  ordersCount: document.getElementById('ordersCount'),
  statusChips: document.getElementById('statusChips'),
  searchInput: document.getElementById('searchInput'),
  customersBody: document.querySelector('#customersTable tbody'),
  customersEmpty: document.getElementById('customersEmpty'),
  sourceBadge: document.getElementById('sourceBadge'),
  todayLabel: document.getElementById('todayLabel'),
  orderModal: document.getElementById('orderModal'),
  orderForm: document.getElementById('orderForm'),
  orderFormError: document.getElementById('orderFormError'),
  customerModal: document.getElementById('customerModal'),
  customerForm: document.getElementById('customerForm'),
  customerFormError: document.getElementById('customerFormError'),
  formTotal: document.getElementById('formTotal'),
  toast: document.getElementById('toast')
};

/* ---------------------------- التنبيه ---------------------------- */

let toastTimer = null;

function showToast(message, type = 'ok') {
  el.toast.textContent = message;
  el.toast.className = `toast is-visible toast--${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.className = 'toast';
  }, 3200);
}

/* ------------------------- التنقل بين الشاشات ------------------------- */

function setView(view) {
  state.view = view;
  Object.entries(el.views).forEach(([name, section]) => {
    section.hidden = name !== view;
  });
  el.tabs.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.dataset.view === view);
  });
}

function handleHash() {
  const hash = location.hash.replace('#', '') || 'dashboard';

  if (hash === 'new-order') {
    setView('orders');
    openOrderModal();
    return;
  }

  closeModals();
  setView(['dashboard', 'orders', 'customers'].includes(hash) ? hash : 'dashboard');
}

/* --------------------------- تحميل البيانات --------------------------- */

async function refresh() {
  const [orders, customers, stats] = await Promise.all([
    api.listOrders(state.filters),
    api.listCustomers(),
    api.getStats()
  ]);

  state.orders = orders;
  state.customers = customers;
  state.stats = stats;

  renderAll();
}

function renderAll() {
  renderKpis();
  renderRecent();
  renderCategoryBars();
  renderOrders();
  renderCustomers();
}

/* ---------------------------- لوحة التحكم ---------------------------- */

function renderKpis() {
  const stats = state.stats;
  if (!stats) return;

  const activeCount = stats.byStatus.new + stats.byStatus.in_progress + stats.byStatus.ready;

  const cards = [
    {
      label: 'إجمالي الطلبات',
      value: money.format(stats.ordersCount),
      hint: `${money.format(stats.byStatus.new)} طلبات جديدة لسه ما ابدأتش`,
      icon: 'M4 7h16M4 12h16M4 17h10'
    },
    {
      label: 'طلبات شغالة',
      value: money.format(activeCount),
      hint: `بقيمة ${formatMoney(stats.activeValue)}`,
      icon: 'M12 8v4l3 2M12 3a9 9 0 100 18 9 9 0 000-18z'
    },
    {
      label: 'مبيعات محققة',
      value: formatMoney(stats.deliveredValue),
      hint: `من ${money.format(stats.byStatus.delivered)} طلبات مسلّمة`,
      icon: 'M3 17l6-6 4 4 8-8M21 7v5h-5'
    },
    {
      label: 'العملاء',
      value: money.format(stats.customersCount),
      hint: `إجمالي قيمة الطلبات ${formatMoney(stats.totalValue)}`,
      icon: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM22 21v-2a4 4 0 00-3-3.87'
    }
  ];

  el.kpis.innerHTML = cards
    .map(
      (card) => `
      <article class="kpi">
        <span class="kpi__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="${card.icon}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <p class="kpi__label">${card.label}</p>
        <p class="kpi__value">${card.value}</p>
        <p class="kpi__hint">${card.hint}</p>
      </article>`
    )
    .join('');
}

function renderRecent() {
  const rows = state.orders.slice(0, 6);

  el.recentBody.innerHTML = rows
    .map(
      (order) => `
      <tr>
        <td data-label="كود الطلب"><span class="code">${escapeHtml(order.code)}</span></td>
        <td data-label="العميل">${escapeHtml(order.customerName)}</td>
        <td data-label="القطعة" class="cell-item">${escapeHtml(order.item)}</td>
        <td data-label="الإجمالي"><span class="amount">${formatMoney(order.total)}</span></td>
        <td data-label="الحالة"><span class="pill pill--${order.status}">${STATUS_LABELS[order.status]}</span></td>
      </tr>`
    )
    .join('');
}

function renderCategoryBars() {
  const stats = state.stats;
  if (!stats) return;

  const entries = Object.entries(stats.byCategory).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(([, count]) => count), 1);

  el.categoryBars.innerHTML = entries
    .map(
      ([category, count]) => `
      <li class="bar">
        <div class="bar__top">
          <span class="bar__name">${escapeHtml(category)}</span>
          <span class="bar__count">${money.format(count)} طلب</span>
        </div>
        <div class="bar__track"><span class="bar__fill" style="width:${Math.round((count / max) * 100)}%"></span></div>
      </li>`
    )
    .join('');
}

/* ----------------------------- الطلبات ----------------------------- */

function renderChips() {
  const chips = [{ key: 'all', label: 'الكل' }, ...STATUS_ORDER.map((status) => ({ key: status, label: STATUS_LABELS[status] }))];

  el.statusChips.innerHTML = chips
    .map(
      (chip) => `
      <button type="button" class="chip ${state.filters.status === chip.key ? 'is-active' : ''}"
              data-status="${chip.key}">${chip.label}</button>`
    )
    .join('');
}

function statusOptions(order) {
  const allowed = STATUS_FLOW[order.status] || [];

  return STATUS_ORDER.map((status) => {
    const isCurrent = status === order.status;
    const isAllowed = allowed.includes(status);
    return `<option value="${status}" ${isCurrent ? 'selected' : ''} ${isAllowed || isCurrent ? '' : 'disabled'}>
      ${STATUS_LABELS[status]}${isAllowed ? ' ←' : ''}
    </option>`;
  }).join('');
}

function renderOrders() {
  renderChips();

  const orders = state.orders;
  el.ordersCount.textContent = orders.length ? `${money.format(orders.length)} طلب` : '';
  el.ordersEmpty.hidden = orders.length > 0;

  el.ordersBody.innerHTML = orders
    .map(
      (order) => `
      <tr>
        <td data-label="كود الطلب"><span class="code">${escapeHtml(order.code)}</span></td>
        <td data-label="العميل">
          <span class="customer">${escapeHtml(order.customerName)}</span>
          <span class="customer__phone">${escapeHtml(order.customerPhone)}</span>
        </td>
        <td data-label="القطعة" class="cell-item">${escapeHtml(order.item)}</td>
        <td data-label="القسم"><span class="tag">${escapeHtml(order.category)}</span></td>
        <td data-label="الكمية">${money.format(order.quantity)}</td>
        <td data-label="الإجمالي"><span class="amount">${formatMoney(order.total)}</span></td>
        <td data-label="الحالة">
          <span class="pill pill--${order.status}">${STATUS_LABELS[order.status]}</span>
        </td>
        <td data-label="التسليم">${formatDate(order.dueDate)}</td>
        <td data-label="إجراءات" class="cell-actions">
          <select class="status-select" data-id="${order.id}" aria-label="تغيير حالة ${escapeHtml(order.code)}">
            ${statusOptions(order)}
          </select>
          <button type="button" class="icon-btn icon-btn--danger" data-delete-order="${order.id}"
                  aria-label="حذف ${escapeHtml(order.code)}" title="حذف الطلب">✕</button>
        </td>
      </tr>`
    )
    .join('');
}

/* ----------------------------- العملاء ----------------------------- */

function renderCustomers() {
  const customers = state.customers;
  el.customersEmpty.hidden = customers.length > 0;

  el.customersBody.innerHTML = customers
    .map(
      (customer) => `
      <tr>
        <td data-label="العميل"><span class="customer">${escapeHtml(customer.name)}</span></td>
        <td data-label="الهاتف"><a class="phone" href="tel:${escapeHtml(customer.phone)}">${escapeHtml(customer.phone)}</a></td>
        <td data-label="المدينة">${escapeHtml(customer.city || '—')}</td>
        <td data-label="عدد الطلبات">${money.format(customer.ordersCount || 0)}</td>
        <td data-label="قيمة المشتريات"><span class="amount">${formatMoney(customer.totalSpent || 0)}</span></td>
        <td data-label="إجراءات" class="cell-actions">
          <button type="button" class="icon-btn icon-btn--danger" data-delete-customer="${customer.id}"
                  aria-label="حذف ${escapeHtml(customer.name)}" title="حذف العميل">✕</button>
        </td>
      </tr>`
    )
    .join('');
}

/* ------------------------------ النوافذ ------------------------------ */

function openOrderModal() {
  el.orderForm.reset();
  el.orderFormError.hidden = true;
  el.formTotal.textContent = formatMoney(0);

  const select = document.getElementById('f-customer');
  select.innerHTML =
    '<option value="">— اختار عميل —</option>' +
    state.customers
      .map((customer) => `<option value="${customer.id}">${escapeHtml(customer.name)}</option>`)
      .join('');

  el.orderModal.hidden = false;
  document.body.classList.add('is-locked');
}

function openCustomerModal() {
  el.customerForm.reset();
  el.customerFormError.hidden = true;
  el.customerModal.hidden = false;
  document.body.classList.add('is-locked');
}

function closeModals() {
  el.orderModal.hidden = true;
  el.customerModal.hidden = true;
  document.body.classList.remove('is-locked');
  if (location.hash === '#new-order') {
    history.replaceState(null, '', '#orders');
    setView('orders');
  }
}

function formValues(form) {
  return Object.fromEntries(new FormData(form).entries());
}

/* ----------------------------- الأحداث ----------------------------- */

function bindEvents() {
  // التنقل
  window.addEventListener('hashchange', handleHash);

  // الفلترة بالحالة
  el.statusChips.addEventListener('click', async (event) => {
    const chip = event.target.closest('[data-status]');
    if (!chip) return;

    state.filters.status = chip.dataset.status;
    try {
      state.orders = await api.listOrders(state.filters);
      renderOrders();
    } catch (error) {
      showToast(error.message, 'error');
    }
  });

  // البحث (مع تأخير بسيط عشان ما نبعتش طلب مع كل حرف)
  let searchTimer = null;
  el.searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(async () => {
      state.filters.q = el.searchInput.value.trim();
      try {
        state.orders = await api.listOrders(state.filters);
        renderOrders();
      } catch (error) {
        showToast(error.message, 'error');
      }
    }, 250);
  });

  // تغيير حالة طلب
  el.ordersBody.addEventListener('change', async (event) => {
    const select = event.target.closest('.status-select');
    if (!select) return;

    const id = select.dataset.id;
    const status = select.value;

    try {
      await api.changeOrderStatus(id, status);
      showToast(`تم تحديث الحالة إلى «${STATUS_LABELS[status]}»`);
      await refresh();
    } catch (error) {
      showToast(error.message, 'error');
      await refresh();
    }
  });

  // حذف طلب
  el.ordersBody.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-delete-order]');
    if (!button) return;
    if (!confirm('متأكد إنك عايز تحذف الطلب ده؟ الخطوة دي مش بترجع.')) return;

    try {
      await api.deleteOrder(button.dataset.deleteOrder);
      showToast('تم حذف الطلب');
      await refresh();
    } catch (error) {
      showToast(error.message, 'error');
    }
  });

  // حذف عميل
  el.customersBody.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-delete-customer]');
    if (!button) return;
    if (!confirm('متأكد إنك عايز تحذف العميل ده؟')) return;

    try {
      await api.deleteCustomer(button.dataset.deleteCustomer);
      showToast('تم حذف العميل');
      await refresh();
    } catch (error) {
      showToast(error.message, 'error');
    }
  });

  // نافذة طلب جديد
  document.getElementById('newOrderBtn').addEventListener('click', openOrderModal);
  document.getElementById('newCustomerBtn').addEventListener('click', openCustomerModal);
  document.querySelectorAll('[data-close-modal]').forEach((node) => {
    node.addEventListener('click', closeModals);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModals();
  });

  // معاينة الإجمالي أثناء الكتابة
  const quantityInput = document.getElementById('f-quantity');
  const priceInput = document.getElementById('f-price');
  const updateTotal = () => {
    const quantity = Number(quantityInput.value) || 0;
    const price = Number(priceInput.value) || 0;
    el.formTotal.textContent = formatMoney(quantity * price);
  };
  quantityInput.addEventListener('input', updateTotal);
  priceInput.addEventListener('input', updateTotal);

  // حفظ طلب جديد
  el.orderForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    el.orderFormError.hidden = true;

    const values = formValues(el.orderForm);
    const submitButton = document.getElementById('orderSubmitBtn');
    submitButton.disabled = true;

    try {
      const order = await api.createOrder(values);
      closeModals();
      showToast(`تم إنشاء الطلب ${order.code}`);
      await refresh();
      location.hash = '#orders';
    } catch (error) {
      el.orderFormError.textContent = error.message;
      el.orderFormError.hidden = false;
    } finally {
      submitButton.disabled = false;
    }
  });

  // حفظ عميل جديد
  el.customerForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    el.customerFormError.hidden = true;

    const values = formValues(el.customerForm);

    try {
      await api.createCustomer(values);
      closeModals();
      showToast('تم إضافة العميل');
      await refresh();
    } catch (error) {
      el.customerFormError.textContent = error.message;
      el.customerFormError.hidden = false;
    }
  });
}

/* ------------------------------ التشغيل ------------------------------ */

async function init() {
  el.todayLabel.textContent = longDateFmt.format(new Date());

  bindEvents();

  // هل السيرفر موجود؟ لو لا، نشتغل بالبيانات التجريبية (وضع auto)
  await api.ensureReady();

  el.sourceBadge.textContent = api.mode === 'demo' ? 'بيانات تجريبية' : 'متصل بالسيرفر';
  el.sourceBadge.classList.toggle('badge-source--demo', api.mode === 'demo');

  // نحمّل البيانات الأول، بعدين نحدد الشاشة المطلوبة من الرابط
  // (عشان نافذة «طلب جديد» تفتح وقايمة العملاء جاهزة)
  try {
    await refresh();
  } catch (error) {
    showToast(error.message, 'error');
    el.kpis.innerHTML = `
      <div class="alert">
        <strong>مش قادر أوصل للسيرفر.</strong>
        <span>شغّل السيرفر الأول: <code>cd app/application &amp;&amp; npm install &amp;&amp; npm start</code> — التفاصيل في README.</span>
      </div>`;
  }

  handleHash();
}

init();
