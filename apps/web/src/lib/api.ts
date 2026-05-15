export type DashboardMetric = {
  label: string;
  value: string;
  change: string;
  tone: "green" | "amber" | "red" | "blue" | string;
};

export type PriorityAction = {
  id: string;
  title: string;
  owner: string;
  priority: string;
  due: string;
  impact: string;
};

export type Risk = {
  id: string;
  title: string;
  description: string;
  severity: string;
};

export type SalesDay = {
  day: string;
  amount: number;
  orders: number;
};

export type RecentOrder = {
  id: string;
  customer: string;
  total: string;
  status: string;
  paymentStatus: string;
  shippingStatus: string;
};

export type Alert = {
  id: string;
  title: string;
  priority: string;
  suggestedAction: string;
};

export type DashboardSummary = {
  workspace: {
    id: string;
    name: string;
    currency: string;
    timezone: string;
    businessType: string;
  };
  metrics: DashboardMetric[];
  priorityActions: PriorityAction[];
  risks: Risk[];
  sales: SalesDay[];
  recentOrders: RecentOrder[];
  alerts: Alert[];
};

const fallbackSummary: DashboardSummary = {
  workspace: {
    id: "workspace_riyadh_01",
    name: "متجر الرياض",
    currency: "SAR",
    timezone: "Asia/Riyadh",
    businessType: "Ecommerce"
  },
  metrics: [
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
  ],
  priorityActions: [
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
  ],
  risks: [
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
    }
  ],
  sales: [
    { day: "السبت", amount: 31800, orders: 91 },
    { day: "الأحد", amount: 35400, orders: 104 },
    { day: "الإثنين", amount: 32950, orders: 96 },
    { day: "الثلاثاء", amount: 41100, orders: 122 },
    { day: "الأربعاء", amount: 39750, orders: 117 },
    { day: "الخميس", amount: 42850, orders: 129 }
  ],
  recentOrders: [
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
    }
  ],
  alerts: [
    {
      id: "alert_001",
      title: "مخزون منخفض لباقة العناية",
      priority: "HIGH",
      suggestedAction: "أنشئ طلب توريد عاجل بحد أدنى 120 وحدة."
    }
  ]
};

type ApiEnvelope<T> = {
  success: boolean;
  data: T | null;
  error: { code: string; message: string } | null;
};

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const apiBaseUrl =
    process.env.API_INTERNAL_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:4000/api/v1";

  try {
    const response = await fetch(`${apiBaseUrl}/dashboard/summary`, {
      next: { revalidate: 30 }
    });

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`);
    }

    const body = (await response.json()) as ApiEnvelope<DashboardSummary>;
    return body.data ?? fallbackSummary;
  } catch {
    return fallbackSummary;
  }
}
