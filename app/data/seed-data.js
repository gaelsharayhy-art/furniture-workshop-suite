/**
 * ============================================================
 *  بيانات تجريبية (Seed Data)
 * ============================================================
 *  هذه البيانات تُستخدم مرة واحدة فقط: أول مرة يشتغل فيها السيرفر
 *  وهو مش لاقي ملف store/db.json.
 *
 *  بعد كده كل التعديلات (إضافة طلب، تغيير حالة...) تتخزن في
 *  ملف store/db.json وتبقى هي المصدر.
 *
 *  عايز ترجّع البيانات التجريبية من الأول؟
 *  امسح ملف store/db.json وشغّل السيرفر تاني، أو نفّذ: npm run seed
 */

// العملاء: كل عميل له رقم id متسلسل
const customers = [
  {
    id: 1,
    name: 'أحمد السيد',
    phone: '01001234567',
    city: 'طنطا',
    address: 'شارع البحر — أمام مسجد السيد البدوي',
    notes: 'يفضّل التواصل بعد المغرب',
    createdAt: '2026-11-02T10:15:00+02:00'
  },
  {
    id: 2,
    name: 'منى عبد الرحمن',
    phone: '01122334455',
    city: 'المحلة الكبرى',
    address: 'شارع الجمهورية — برج النور',
    notes: '',
    createdAt: '2026-11-05T13:40:00+02:00'
  },
  {
    id: 3,
    name: 'مصطفى كامل',
    phone: '01233445566',
    city: 'طنطا',
    address: 'حي الجيش — عمارة ١٢',
    notes: 'عميل قديم — له خصم ٥٪',
    createdAt: '2026-10-21T09:05:00+02:00'
  },
  {
    id: 4,
    name: 'هدى شعبان',
    phone: '01099887766',
    city: 'سمنود',
    address: 'شارع المستشفى',
    notes: '',
    createdAt: '2026-11-18T17:25:00+02:00'
  },
  {
    id: 5,
    name: 'كريم فتحي',
    phone: '01555667788',
    city: 'القاهرة',
    address: 'مدينة نصر — عباس العقاد',
    notes: 'التسليم في القاهرة (مصاريف نقل إضافية)',
    createdAt: '2026-11-22T12:00:00+02:00'
  },
  {
    id: 6,
    name: 'سارة إبراهيم',
    phone: '01066554433',
    city: 'طنطا',
    address: 'شارع سعيد',
    notes: '',
    createdAt: '2026-11-27T19:30:00+02:00'
  },
  {
    id: 7,
    name: 'محمود عبد العال',
    phone: '01188776655',
    city: 'كفر الزيات',
    address: 'شارع الجيش',
    notes: '',
    createdAt: '2026-11-29T11:10:00+02:00'
  },
  {
    id: 8,
    name: 'نهى مصطفى',
    phone: '01277889900',
    city: 'طنطا',
    address: 'شارع النحاس',
    notes: 'متابعة الطلب على واتساب',
    createdAt: '2026-12-01T08:50:00+02:00'
  }
];

// الطلبات: كل طلب مربوط بعميل عن طريق customerId
const orders = [
  {
    id: 1,
    code: 'ORD-1001',
    customerId: 1,
    item: 'ركنة ٧ مقاعد — قماش كتان بيج',
    category: 'موبيليا',
    quantity: 1,
    unitPrice: 18500,
    total: 18500,
    status: 'in_progress',
    dueDate: '2026-12-14',
    notes: 'العميل عايز القاعدة خشب زان',
    createdAt: '2026-11-28T09:30:00+02:00',
    updatedAt: '2026-12-04T11:00:00+02:00'
  },
  {
    id: 2,
    code: 'ORD-1002',
    customerId: 2,
    item: 'غرفة نوم كاملة: سرير ١٨٠ + دولاب ٦ أبواب + كومودينو',
    category: 'موبيليا',
    quantity: 1,
    unitPrice: 42000,
    total: 42000,
    status: 'in_progress',
    dueDate: '2026-12-20',
    notes: 'لون الخشب: بني كرز',
    createdAt: '2026-11-30T14:10:00+02:00',
    updatedAt: '2026-12-05T10:20:00+02:00'
  },
  {
    id: 3,
    code: 'ORD-1003',
    customerId: 3,
    item: 'تنجيد كنب ٦ مقاعد — جلد طبيعي بني',
    category: 'تنجيد',
    quantity: 6,
    unitPrice: 1450,
    total: 8700,
    status: 'ready',
    dueDate: '2026-12-09',
    notes: 'تم استلام الكنب من العميل',
    createdAt: '2026-11-24T12:45:00+02:00',
    updatedAt: '2026-12-05T16:30:00+02:00'
  },
  {
    id: 4,
    code: 'ORD-1004',
    customerId: 4,
    item: 'ستائر غرفة معيشة — مخمل أخضر زيتي',
    category: 'ستائر',
    quantity: 4,
    unitPrice: 950,
    total: 3800,
    status: 'new',
    dueDate: '2026-12-18',
    notes: '',
    createdAt: '2026-12-02T10:05:00+02:00',
    updatedAt: '2026-12-02T10:05:00+02:00'
  },
  {
    id: 5,
    code: 'ORD-1005',
    customerId: 5,
    item: 'مرتبة طبية ١٦٠×٢٠٠ — فوم مضغوط',
    category: 'مراتب',
    quantity: 1,
    unitPrice: 6200,
    total: 6200,
    status: 'delivered',
    dueDate: '2026-12-02',
    notes: 'اتسلّمت مع فاتورة',
    createdAt: '2026-11-20T09:00:00+02:00',
    updatedAt: '2026-12-02T18:00:00+02:00'
  },
  {
    id: 6,
    code: 'ORD-1006',
    customerId: 6,
    item: 'دولاب ٣ أبواب — أبيض مطفي',
    category: 'موبيليا',
    quantity: 1,
    unitPrice: 9800,
    total: 9800,
    status: 'new',
    dueDate: '2026-12-25',
    notes: '',
    createdAt: '2026-12-03T13:20:00+02:00',
    updatedAt: '2026-12-03T13:20:00+02:00'
  },
  {
    id: 7,
    code: 'ORD-1007',
    customerId: 7,
    item: 'تنجيد كراسي سفرة — ٦ كراسي قماش',
    category: 'تنجيد',
    quantity: 6,
    unitPrice: 420,
    total: 2520,
    status: 'in_progress',
    dueDate: '2026-12-12',
    notes: '',
    createdAt: '2026-11-29T15:40:00+02:00',
    updatedAt: '2026-12-04T09:15:00+02:00'
  },
  {
    id: 8,
    code: 'ORD-1008',
    customerId: 1,
    item: 'ستائر شيش وبلاك آوت — غرفتين',
    category: 'ستائر',
    quantity: 2,
    unitPrice: 1750,
    total: 3500,
    status: 'new',
    dueDate: '2026-12-22',
    notes: 'مقاسات الغرف موجودة في المحل',
    createdAt: '2026-12-04T11:30:00+02:00',
    updatedAt: '2026-12-04T11:30:00+02:00'
  },
  {
    id: 9,
    code: 'ORD-1009',
    customerId: 8,
    item: 'سرير أطفال بدروج — خشب زان',
    category: 'موبيليا',
    quantity: 1,
    unitPrice: 11500,
    total: 11500,
    status: 'ready',
    dueDate: '2026-12-10',
    notes: 'جاهز للتسليم بعد تركيب المساند',
    createdAt: '2026-11-26T10:50:00+02:00',
    updatedAt: '2026-12-05T17:40:00+02:00'
  },
  {
    id: 10,
    code: 'ORD-1010',
    customerId: 2,
    item: 'مرتبة أطفال ١٢٠×٢٠٠',
    category: 'مراتب',
    quantity: 1,
    unitPrice: 3400,
    total: 3400,
    status: 'delivered',
    dueDate: '2026-11-30',
    notes: '',
    createdAt: '2026-11-15T16:20:00+02:00',
    updatedAt: '2026-11-30T12:10:00+02:00'
  },
  {
    id: 11,
    code: 'ORD-1011',
    customerId: 5,
    item: 'كنبة سرير — قماش رمادي',
    category: 'موبيليا',
    quantity: 1,
    unitPrice: 13200,
    total: 13200,
    status: 'cancelled',
    dueDate: '2026-12-05',
    notes: 'العميل أجّل الطلب لشهر يناير',
    createdAt: '2026-11-23T09:35:00+02:00',
    updatedAt: '2026-12-01T10:00:00+02:00'
  },
  {
    id: 12,
    code: 'ORD-1012',
    customerId: 3,
    item: 'مكتبة خشب زان — ٤ رفوف',
    category: 'موبيليا',
    quantity: 2,
    unitPrice: 4200,
    total: 8400,
    status: 'delivered',
    dueDate: '2026-12-04',
    notes: '',
    createdAt: '2026-11-19T11:25:00+02:00',
    updatedAt: '2026-12-04T19:05:00+02:00'
  },
  {
    id: 13,
    code: 'ORD-1013',
    customerId: 6,
    item: 'تنجيد كرسي مكتب — جلد أسود',
    category: 'تنجيد',
    quantity: 1,
    unitPrice: 750,
    total: 750,
    status: 'in_progress',
    dueDate: '2026-12-16',
    notes: '',
    createdAt: '2026-12-01T12:15:00+02:00',
    updatedAt: '2026-12-03T14:45:00+02:00'
  },
  {
    id: 14,
    code: 'ORD-1014',
    customerId: 4,
    item: 'ستائر مطبخ — قماش مقاوم للماء',
    category: 'ستائر',
    quantity: 2,
    unitPrice: 650,
    total: 1300,
    status: 'delivered',
    dueDate: '2026-12-01',
    notes: '',
    createdAt: '2026-11-17T08:55:00+02:00',
    updatedAt: '2026-12-01T15:30:00+02:00'
  }
];

/**
 * تبني نسخة جديدة من قاعدة البيانات (تُستخدم أول مرة أو عند إعادة التهيئة).
 * counters: أعلى رقم id مستخدم في كل مجموعة، عشان نضيف اللي بعده.
 */
function build() {
  return {
    meta: {
      createdAt: new Date().toISOString(),
      description: 'مخزن بيانات تطبيق إدارة طلبات ورشة الأثاث (نسخة تجريبية)'
    },
    counters: {
      customers: customers.length,
      orders: orders.length
    },
    customers: JSON.parse(JSON.stringify(customers)),
    orders: JSON.parse(JSON.stringify(orders))
  };
}

module.exports = { build };
