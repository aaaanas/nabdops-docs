export const demoWorkspace = {
  id: "workspace_riyadh_01",
  name: "متجر الرياض",
  currency: "SAR",
  timezone: "Asia/Riyadh",
  businessType: "Ecommerce"
};

export const demoMetrics = [
  {
    label: "المبيعات اليوم",
    value: "42,850 ر.س",
    change: "+18%",
    tone: "green"
  },
  {
    label: "طلبات تحتاج انتباه",
    value: "17",
    change: "5 عالية الأولوية",
    tone: "amber"
  },
  {
    label: "منتجات منخفضة المخزون",
    value: "9",
    change: "3 ستنفد خلال يومين",
    tone: "red"
  },
  {
    label: "عملاء معرضون للتوقف",
    value: "126",
    change: "قطاع VIP أولا",
    tone: "blue"
  }
];

export const demoActions = [
  {
    id: "action_001",
    title: "إعادة طلب مخزون SKU-KSA-118",
    owner: "المخزون",
    priority: "عالية",
    due: "اليوم",
    impact: "يحمي 31 طلبا متوقعا"
  },
  {
    id: "action_002",
    title: "متابعة 8 شحنات متأخرة",
    owner: "العمليات",
    priority: "عالية",
    due: "اليوم",
    impact: "يخفض شكاوى الدعم"
  },
  {
    id: "action_003",
    title: "إرسال عرض واتساب للعملاء الخاملين",
    owner: "التسويق",
    priority: "متوسطة",
    due: "غدا",
    impact: "استعادة 22 عميلا محتملا"
  }
];

export const demoRisks = [
  {
    id: "risk_001",
    title: "ارتفاع إلغاء الدفع عند الاستلام",
    description: "المعدل وصل إلى 14% في المنطقة الشرقية خلال آخر 7 أيام.",
    severity: "عالية"
  },
  {
    id: "risk_002",
    title: "انخفاض مبيعات العطور",
    description: "الفئة أقل من المتوسط الشهري بنسبة 11% رغم ثبات الزيارات.",
    severity: "متوسطة"
  },
  {
    id: "risk_003",
    title: "تأخر تحديث بيانات المنتجات",
    description: "آخر ملف مخزون تم استيراده قبل 3 أيام.",
    severity: "منخفضة"
  }
];

export const demoSales = [
  { day: "السبت", amount: 31800, orders: 91 },
  { day: "الأحد", amount: 35400, orders: 104 },
  { day: "الإثنين", amount: 32950, orders: 96 },
  { day: "الثلاثاء", amount: 41100, orders: 122 },
  { day: "الأربعاء", amount: 39750, orders: 117 },
  { day: "الخميس", amount: 42850, orders: 129 }
];

export const demoOrders = [
  {
    id: "ORD-10492",
    customer: "سارة العتيبي",
    total: "689 ر.س",
    status: "قيد التجهيز",
    paymentStatus: "مدفوع",
    shippingStatus: "تجهيز"
  },
  {
    id: "ORD-10491",
    customer: "عبدالله الحربي",
    total: "1,240 ر.س",
    status: "مؤكد",
    paymentStatus: "مدفوع",
    shippingStatus: "لم يشحن"
  },
  {
    id: "ORD-10490",
    customer: "نورة القحطاني",
    total: "312 ر.س",
    status: "معلق",
    paymentStatus: "غير مدفوع",
    shippingStatus: "لم يشحن"
  }
];

export const demoProducts = [
  {
    id: "prod_001",
    sku: "SKU-KSA-118",
    name: "باقة عناية فاخرة",
    category: "العناية",
    price: 219,
    stockQuantity: 4
  },
  {
    id: "prod_002",
    sku: "SKU-KSA-204",
    name: "عطر شرقي 100ml",
    category: "العطور",
    price: 349,
    stockQuantity: 38
  },
  {
    id: "prod_003",
    sku: "SKU-KSA-317",
    name: "صندوق هدايا",
    category: "الهدايا",
    price: 89,
    stockQuantity: 11
  }
];

export const demoCustomers = [
  {
    id: "cust_001",
    name: "سارة العتيبي",
    phone: "+966500000001",
    email: "sarah@example.com",
    totalSpent: 4820,
    lastOrderDate: "2026-05-14"
  },
  {
    id: "cust_002",
    name: "عبدالله الحربي",
    phone: "+966500000002",
    email: "abdullah@example.com",
    totalSpent: 1930,
    lastOrderDate: "2026-05-13"
  },
  {
    id: "cust_003",
    name: "نورة القحطاني",
    phone: "+966500000003",
    email: "noura@example.com",
    totalSpent: 760,
    lastOrderDate: "2026-04-08"
  }
];

export const demoAlerts = [
  {
    id: "alert_001",
    type: "LOW_STOCK",
    priority: "HIGH",
    title: "مخزون منخفض لباقة العناية",
    description: "المتوفر 4 وحدات ومتوسط الطلب اليومي 15 وحدة.",
    suggestedAction: "أنشئ طلب توريد عاجل بحد أدنى 120 وحدة.",
    status: "OPEN"
  },
  {
    id: "alert_002",
    type: "DELAYED_SHIPPING",
    priority: "HIGH",
    title: "شحنات متأخرة لشركة التوصيل",
    description: "8 طلبات تجاوزت SLA المتفق عليه.",
    suggestedAction: "ارسل رسالة اعتذار جاهزة وافتح متابعة مع الناقل.",
    status: "OPEN"
  }
];
