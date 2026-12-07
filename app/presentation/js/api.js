/**
 * ============================================================
 *  طبقة الاتصال بالـ API
 * ============================================================
 *  كل كلام الواجهة مع السيرفر بيمر من هنا، عشان:
 *   - الواجهة ما تحتاجش تعرف fetch ولا عناوين المواقع
 *   - لو العنوان اتغير، نغيّره في مكان واحد (config.js)
 *
 *  فيه تنفيذين بنفس الواجهة (نفس الأسماء):
 *    RemoteApi → بيكلم السيرفر الحقيقي (طبقة التطبيق)
 *    DemoApi   → بيانات تجريبية في المتصفح، للمعاينة على GitHub Pages
 */

/* ==========================================================
   ١) الاتصال بالسيرفر الحقيقي
   ========================================================== */
const RemoteApi = (() => {
  const BASE = window.APP_CONFIG.API_BASE_URL.replace(/\/$/, '');

  async function request(path, options = {}) {
    let response;

    try {
      response = await fetch(`${BASE}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options
      });
    } catch (networkError) {
      throw new Error('تعذر الاتصال بالسيرفر — تأكد إن السيرفر شغال (npm start)');
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.error || `الطلب فشل (كود ${response.status})`);
    }
    return data;
  }

  const query = (params) => {
    const clean = Object.entries(params || {}).filter(([, value]) => value !== '' && value != null);
    return clean.length ? `?${new URLSearchParams(clean)}` : '';
  };

  return {
    mode: 'server',
    /** فحص سريع: هل السيرفر موجود أصلًا؟ */
    ping: () => request('/api/health'),
    listOrders: (filters) => request(`/api/orders${query(filters)}`).then((data) => data.orders),
    createOrder: (payload) =>
      request('/api/orders', { method: 'POST', body: JSON.stringify(payload) }).then((data) => data.order),
    changeOrderStatus: (id, status) =>
      request(`/api/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      }).then((data) => data.order),
    deleteOrder: (id) => request(`/api/orders/${id}`, { method: 'DELETE' }),
    listCustomers: (filters) =>
      request(`/api/customers${query(filters)}`).then((data) => data.customers),
    createCustomer: (payload) =>
      request('/api/customers', { method: 'POST', body: JSON.stringify(payload) }).then(
        (data) => data.customer
      ),
    deleteCustomer: (id) => request(`/api/customers/${id}`, { method: 'DELETE' }),
    getStats: () => request('/api/stats')
  };
})();

/* ==========================================================
   ٢) بيانات تجريبية في المتصفح (معاينة بس)
   ========================================================== */
const DemoApi = (() => {
  const STORAGE_KEY = 'workshop-demo-db-v1';
  const STATUS_FLOW = {
    new: ['in_progress', 'cancelled'],
    in_progress: ['ready', 'cancelled'],
    ready: ['delivered', 'cancelled'],
    delivered: [],
    cancelled: []
  };

  function load() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);

    const fresh = JSON.parse(JSON.stringify(window.DEMO_SEED));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }

  function save(db) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  const delay = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 120));

  return {
    mode: 'demo',

    async listOrders(filters = {}) {
      const db = load();
      let rows = db.orders.map((order) => {
        const customer = db.customers.find((item) => item.id === order.customerId);
        return {
          ...order,
          customerName: customer ? customer.name : 'عميل محذوف',
          customerPhone: customer ? customer.phone : ''
        };
      });

      if (filters.status && filters.status !== 'all') {
        rows = rows.filter((order) => order.status === filters.status);
      }
      if (filters.q) {
        const term = filters.q.toLowerCase();
        rows = rows.filter((order) =>
          [order.code, order.item, order.customerName, order.category].join(' ').toLowerCase().includes(term)
        );
      }

      return delay(rows.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    },

    async createOrder(payload) {
      const db = load();
      const quantity = Number(payload.quantity);
      const unitPrice = Number(payload.unitPrice);

      if (!db.customers.some((customer) => customer.id === Number(payload.customerId))) {
        throw new Error('العميل المحدد مش موجود');
      }
      if (!(quantity > 0)) throw new Error('الكمية لازم تكون أكبر من صفر');

      db.counters.orders += 1;
      const now = new Date().toISOString();
      const order = {
        id: db.counters.orders,
        code: `ORD-${1000 + db.counters.orders}`,
        customerId: Number(payload.customerId),
        item: String(payload.item).trim(),
        category: payload.category,
        quantity,
        unitPrice,
        total: quantity * unitPrice,
        status: 'new',
        dueDate: payload.dueDate || '',
        notes: payload.notes || '',
        createdAt: now,
        updatedAt: now
      };

      db.orders.push(order);
      save(db);
      return delay(order);
    },

    async changeOrderStatus(id, status) {
      const db = load();
      const order = db.orders.find((row) => row.id === Number(id));
      if (!order) throw new Error('الطلب مش موجود');
      if (!(STATUS_FLOW[order.status] || []).includes(status)) {
        throw new Error('مش مسموح بالانتقال ده');
      }

      order.status = status;
      order.updatedAt = new Date().toISOString();
      save(db);
      return delay(order);
    },

    async deleteOrder(id) {
      const db = load();
      db.orders = db.orders.filter((order) => order.id !== Number(id));
      save(db);
      return delay({ deleted: true });
    },

    async listCustomers(filters = {}) {
      const db = load();
      let rows = db.customers.map((customer) => {
        const orders = db.orders.filter((order) => order.customerId === customer.id);
        return {
          ...customer,
          ordersCount: orders.length,
          totalSpent: orders
            .filter((order) => order.status !== 'cancelled')
            .reduce((sum, order) => sum + order.total, 0)
        };
      });

      if (filters.q) {
        const term = filters.q.toLowerCase();
        rows = rows.filter((customer) =>
          [customer.name, customer.phone, customer.city].join(' ').toLowerCase().includes(term)
        );
      }
      return delay(rows.sort((a, b) => a.name.localeCompare(b.name, 'ar')));
    },

    async createCustomer(payload) {
      const db = load();
      if (db.customers.some((customer) => customer.phone === payload.phone)) {
        throw new Error('في عميل مسجل بنفس الرقم');
      }
      db.counters.customers += 1;
      const customer = {
        id: db.counters.customers,
        name: String(payload.name).trim(),
        phone: String(payload.phone).trim(),
        city: payload.city || '',
        address: payload.address || '',
        notes: '',
        createdAt: new Date().toISOString()
      };
      db.customers.push(customer);
      save(db);
      return delay(customer);
    },

    async deleteCustomer(id) {
      const db = load();
      if (db.orders.some((order) => order.customerId === Number(id))) {
        throw new Error('مينفعش نحذف عميل عنده طلبات');
      }
      db.customers = db.customers.filter((customer) => customer.id !== Number(id));
      save(db);
      return delay({ deleted: true });
    },

    async getStats() {
      const db = load();
      const byStatus = { new: 0, in_progress: 0, ready: 0, delivered: 0, cancelled: 0 };
      const byCategory = {};

      db.orders.forEach((order) => {
        byStatus[order.status] = (byStatus[order.status] || 0) + 1;
        byCategory[order.category] = (byCategory[order.category] || 0) + 1;
      });

      const sum = (list) => list.reduce((total, order) => total + order.total, 0);
      const active = db.orders.filter((order) => ['new', 'in_progress', 'ready'].includes(order.status));

      return delay({
        ordersCount: db.orders.length,
        customersCount: db.customers.length,
        byStatus,
        byCategory,
        activeValue: sum(active),
        deliveredValue: sum(db.orders.filter((order) => order.status === 'delivered')),
        totalValue: sum(db.orders.filter((order) => order.status !== 'cancelled'))
      });
    }
  };
})();

/* ==========================================================
   ٣) الاختيار: أي تنفيذ هنستخدم؟
   ========================================================== */

/**
 * الموزّع: بيختار التنفيذ المناسب مرة واحدة عند التشغيل،
 * وبعدها كل الدوال بتتنادي على التنفيذ المختار.
 *
 * في الوضع 'auto': لو الصفحة مفتوحة على استضافة ثابتة (GitHub Pages)
 * أو السيرفر مش شغال، بنستخدم البيانات التجريبية تلقائيًا.
 */
const api = (() => {
  let impl = window.APP_CONFIG.RESOLVED_MODE === 'demo' ? DemoApi : RemoteApi;

  return {
    get mode() {
      return impl.mode;
    },

    /** نتأكد إن السيرفر شغال، وإلا نرجع للبيانات التجريبية (في وضع auto بس) */
    async ensureReady() {
      if (impl === DemoApi || window.APP_CONFIG.MODE !== 'auto') return;

      try {
        await RemoteApi.ping();
      } catch (error) {
        impl = DemoApi;
      }
    },

    listOrders: (...args) => impl.listOrders(...args),
    createOrder: (...args) => impl.createOrder(...args),
    changeOrderStatus: (...args) => impl.changeOrderStatus(...args),
    deleteOrder: (...args) => impl.deleteOrder(...args),
    listCustomers: (...args) => impl.listCustomers(...args),
    createCustomer: (...args) => impl.createCustomer(...args),
    deleteCustomer: (...args) => impl.deleteCustomer(...args),
    getStats: () => impl.getStats()
  };
})();
