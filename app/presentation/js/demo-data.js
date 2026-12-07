/**
 * ============================================================
 *  بيانات تجريبية للواجهة (وضع المعاينة فقط)
 * ============================================================
 *  بتُستخدم لما الصفحة تتفتح من GitHub Pages أو من ملف مباشر
 *  (مفيش سيرفر شغال). بتتخزن في localStorage بتاعة المتصفح.
 *
 *  ملحوظة للمتعلم: القواعد الحقيقية في طبقة التطبيق (Express).
 *  اللي هنا نسخة مبسطة عشان تقدر تشوف الواجهة شغالة على
 *  GitHub Pages قبل ما ترفع السيرفر.
 */

window.DEMO_SEED = {
  counters: { customers: 5, orders: 7 },
  customers: [
    { id: 1, name: 'أحمد السيد', phone: '01001234567', city: 'طنطا', address: 'شارع البحر', notes: 'يفضّل التواصل بعد المغرب', createdAt: '2026-11-02T10:15:00+02:00' },
    { id: 2, name: 'منى عبد الرحمن', phone: '01122334455', city: 'المحلة الكبرى', address: 'شارع الجمهورية', notes: '', createdAt: '2026-11-05T13:40:00+02:00' },
    { id: 3, name: 'مصطفى كامل', phone: '01233445566', city: 'طنطا', address: 'حي الجيش', notes: 'عميل قديم', createdAt: '2026-10-21T09:05:00+02:00' },
    { id: 4, name: 'هدى شعبان', phone: '01099887766', city: 'سمنود', address: 'شارع المستشفى', notes: '', createdAt: '2026-11-18T17:25:00+02:00' },
    { id: 5, name: 'كريم فتحي', phone: '01555667788', city: 'القاهرة', address: 'مدينة نصر', notes: 'التسليم في القاهرة', createdAt: '2026-11-22T12:00:00+02:00' }
  ],
  orders: [
    { id: 1, code: 'ORD-1001', customerId: 1, item: 'ركنة ٧ مقاعد — قماش كتان بيج', category: 'موبيليا', quantity: 1, unitPrice: 18500, total: 18500, status: 'in_progress', dueDate: '2026-12-14', notes: '', createdAt: '2026-11-28T09:30:00+02:00', updatedAt: '2026-12-04T11:00:00+02:00' },
    { id: 2, code: 'ORD-1002', customerId: 2, item: 'غرفة نوم كاملة: سرير ١٨٠ + دولاب ٦ أبواب', category: 'موبيليا', quantity: 1, unitPrice: 42000, total: 42000, status: 'in_progress', dueDate: '2026-12-20', notes: '', createdAt: '2026-11-30T14:10:00+02:00', updatedAt: '2026-12-05T10:20:00+02:00' },
    { id: 3, code: 'ORD-1003', customerId: 3, item: 'تنجيد كنب ٦ مقاعد — جلد طبيعي بني', category: 'تنجيد', quantity: 6, unitPrice: 1450, total: 8700, status: 'ready', dueDate: '2026-12-09', notes: '', createdAt: '2026-11-24T12:45:00+02:00', updatedAt: '2026-12-05T16:30:00+02:00' },
    { id: 4, code: 'ORD-1004', customerId: 4, item: 'ستائر غرفة معيشة — مخمل أخضر زيتي', category: 'ستائر', quantity: 4, unitPrice: 950, total: 3800, status: 'new', dueDate: '2026-12-18', notes: '', createdAt: '2026-12-02T10:05:00+02:00', updatedAt: '2026-12-02T10:05:00+02:00' },
    { id: 5, code: 'ORD-1005', customerId: 5, item: 'مرتبة طبية ١٦٠×٢٠٠ — فوم مضغوط', category: 'مراتب', quantity: 1, unitPrice: 6200, total: 6200, status: 'delivered', dueDate: '2026-12-02', notes: '', createdAt: '2026-11-20T09:00:00+02:00', updatedAt: '2026-12-02T18:00:00+02:00' },
    { id: 6, code: 'ORD-1006', customerId: 1, item: 'ستائر شيش وبلاك آوت — غرفتين', category: 'ستائر', quantity: 2, unitPrice: 1750, total: 3500, status: 'new', dueDate: '2026-12-22', notes: '', createdAt: '2026-12-04T11:30:00+02:00', updatedAt: '2026-12-04T11:30:00+02:00' },
    { id: 7, code: 'ORD-1007', customerId: 3, item: 'مكتبة خشب زان — ٤ رفوف', category: 'موبيليا', quantity: 2, unitPrice: 4200, total: 8400, status: 'delivered', dueDate: '2026-12-04', notes: '', createdAt: '2026-11-19T11:25:00+02:00', updatedAt: '2026-12-04T19:05:00+02:00' }
  ]
};
