import {
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  CheckCircle2,
  ClipboardList,
  MessageSquareText,
  Package,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  Upload,
  Users
} from "lucide-react";
import { OnboardingPanel } from "../components/onboarding-panel";
import { getDashboardSummary, type DashboardMetric } from "../lib/api";

const metricStyles: Record<string, string> = {
  green: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  red: "border-rose-200 bg-rose-50 text-rose-700",
  blue: "border-sky-200 bg-sky-50 text-sky-700"
};

const navItems = [
  { label: "لوحة التحكم", icon: BarChart3, active: true },
  { label: "الطلبات", icon: ClipboardList },
  { label: "المخزون", icon: Package },
  { label: "العملاء", icon: Users },
  { label: "التنبيهات", icon: AlertTriangle },
  { label: "المساعد", icon: Bot }
];

function MetricCard({ metric }: { metric: DashboardMetric }) {
  return (
    <article className="min-h-36 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-5 inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold ${
          metricStyles[metric.tone] ?? metricStyles.blue
        }`}
      >
        {metric.change}
      </div>
      <p className="text-sm font-medium text-slate-500">{metric.label}</p>
      <strong className="mt-2 block text-3xl font-semibold tracking-normal text-slate-950">
        {metric.value}
      </strong>
    </article>
  );
}

export default async function Home() {
  const summary = await getDashboardSummary();
  const maxSales = Math.max(...summary.sales.map((day) => day.amount));

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-slate-950">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-slate-200 bg-slate-950 px-5 py-5 text-white lg:border-b-0 lg:border-l">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-teal-200">NabdOps</p>
              <h1 className="mt-1 text-xl font-semibold">مركز العمليات</h1>
            </div>
            <ShieldCheck className="h-6 w-6 text-teal-300" aria-hidden="true" />
          </div>

          <nav className="mt-8 grid gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition ${
                  item.active
                    ? "bg-white text-slate-950"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
                type="button"
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-8 rounded-lg border border-slate-700 bg-slate-900 p-4">
            <div className="flex items-center gap-2 text-teal-200">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span className="text-sm font-semibold">نبض اليوم</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              ابدأ بالمخزون المنخفض ثم الشحنات المتأخرة قبل حملة واتساب.
            </p>
          </div>
        </aside>

        <section className="px-4 py-5 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                {summary.workspace.name} · {summary.workspace.timezone}
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-normal text-slate-950 sm:text-3xl">
                ما الذي يحتاج قرارك اليوم؟
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                type="button"
                aria-label="بحث"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                type="button"
                aria-label="التنبيهات"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
                type="button"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                <span>استيراد ملف</span>
              </button>
            </div>
          </header>

          <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summary.metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </section>

          <section className="mt-6">
            <OnboardingPanel />
          </section>

          <section className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div>
                  <h3 className="text-base font-semibold">إجراءات الأولوية</h3>
                  <p className="mt-1 text-sm text-slate-500">مرتبة حسب الأثر والوقت</p>
                </div>
                <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              </div>
              <div className="divide-y divide-slate-100">
                {summary.priorityActions.map((action) => (
                  <article
                    key={action.id}
                    className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_140px_110px]"
                  >
                    <div>
                      <h4 className="font-semibold text-slate-950">{action.title}</h4>
                      <p className="mt-1 text-sm text-slate-500">{action.impact}</p>
                    </div>
                    <div className="text-sm">
                      <span className="block text-slate-500">المالك</span>
                      <strong className="font-semibold text-slate-800">{action.owner}</strong>
                    </div>
                    <div className="flex items-center gap-2 md:justify-end">
                      <span className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                        {action.priority}
                      </span>
                      <span className="text-sm font-medium text-slate-500">{action.due}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h3 className="text-base font-semibold">مساعد العمليات</h3>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                أعلى فرصة اليوم هي حماية الطلبات المتوقعة عبر إعادة طلب المخزون، ثم تقليل
                أثر التأخير بإرسال رسائل واتساب جاهزة للعملاء.
              </p>
              <div className="mt-5 grid gap-3">
                <button
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-teal-700 px-3 text-sm font-semibold text-white hover:bg-teal-800"
                  type="button"
                >
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  <span>اسأل عن سبب التغير</span>
                </button>
                <button
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                  type="button"
                >
                  <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                  <span>إنشاء رسالة واتساب</span>
                </button>
              </div>
            </div>
          </section>

          <section className="mt-6 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-base font-semibold">مبيعات آخر 6 أيام</h3>
                <BarChart3 className="h-5 w-5 text-sky-700" aria-hidden="true" />
              </div>
              <div className="grid gap-4">
                {summary.sales.map((day) => (
                  <div key={day.day} className="grid grid-cols-[70px_1fr_86px] items-center gap-3">
                    <span className="text-sm font-medium text-slate-600">{day.day}</span>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-sky-600"
                        style={{ width: `${Math.round((day.amount / maxSales) * 100)}%` }}
                      />
                    </div>
                    <span className="font-mono text-sm text-slate-700">{day.orders} طلب</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <h3 className="text-base font-semibold">المخاطر النشطة</h3>
                <AlertTriangle className="h-5 w-5 text-rose-600" aria-hidden="true" />
              </div>
              <div className="divide-y divide-slate-100">
                {summary.risks.map((risk) => (
                  <article key={risk.id} className="grid gap-2 px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-slate-950">{risk.title}</h4>
                      <span className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700">
                        {risk.severity}
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-slate-600">{risk.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h3 className="text-base font-semibold">آخر الطلبات</h3>
              <Truck className="h-5 w-5 text-slate-700" aria-hidden="true" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-right text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">الطلب</th>
                    <th className="px-5 py-3 font-semibold">العميل</th>
                    <th className="px-5 py-3 font-semibold">الإجمالي</th>
                    <th className="px-5 py-3 font-semibold">الدفع</th>
                    <th className="px-5 py-3 font-semibold">الشحن</th>
                    <th className="px-5 py-3 font-semibold">الحالة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {summary.recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4 font-mono font-semibold text-slate-900">
                        {order.id}
                      </td>
                      <td className="px-5 py-4 text-slate-700">{order.customer}</td>
                      <td className="px-5 py-4 font-semibold text-slate-900">{order.total}</td>
                      <td className="px-5 py-4 text-slate-700">{order.paymentStatus}</td>
                      <td className="px-5 py-4 text-slate-700">{order.shippingStatus}</td>
                      <td className="px-5 py-4">
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
