"use client";

import { Building2, LogIn, Plus, UserPlus } from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";

type AuthUser = {
  id: string;
  name: string;
  email: string;
};

type Workspace = {
  id: string;
  name: string;
  businessType: string;
  currency: string;
  timezone: string;
};

type AuthResponse = {
  token: string;
  user: AuthUser;
  workspace?: Workspace;
  workspaces?: Workspace[];
};

type ApiEnvelope<T> = {
  success: boolean;
  data: T | null;
  error: { code: string; message: string } | null;
};

const tokenStorageKey = "nabdops_session";

export function OnboardingPanel() {
  const [mode, setMode] = useState<"register" | "login">("register");
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [status, setStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const apiBaseUrl = useMemo(
    () => process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1",
    []
  );

  useEffect(() => {
    const storedToken = window.localStorage.getItem(tokenStorageKey);

    if (!storedToken) {
      return;
    }

    setToken(storedToken);
    void refreshSession(storedToken);
  }, []);

  async function apiRequest<T>(
    path: string,
    init: RequestInit = {},
    authToken = token
  ): Promise<T> {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      ...init,
      headers: {
        "content-type": "application/json",
        ...(authToken ? { authorization: `Bearer ${authToken}` } : {}),
        ...init.headers
      }
    });

    const body = (await response.json()) as ApiEnvelope<T>;

    if (!response.ok || !body.success || !body.data) {
      throw new Error(body.error?.message ?? "Request failed");
    }

    return body.data;
  }

  async function refreshSession(sessionToken: string) {
    try {
      const me = await apiRequest<{ user: AuthUser }>("/auth/me", {}, sessionToken);
      const workspaceList = await apiRequest<Workspace[]>(
        "/workspaces",
        {},
        sessionToken
      );

      setUser(me.user);
      setWorkspaces(workspaceList);
      setStatus("الجلسة نشطة");
    } catch {
      window.localStorage.removeItem(tokenStorageKey);
      setToken(null);
      setUser(null);
      setWorkspaces([]);
    }
  }

  async function handleAuthSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    const form = new FormData(event.currentTarget);
    const body =
      mode === "register"
        ? {
            name: String(form.get("name") ?? ""),
            email: String(form.get("email") ?? ""),
            password: String(form.get("password") ?? ""),
            workspaceName: String(form.get("workspaceName") ?? ""),
            businessType: String(form.get("businessType") ?? "Ecommerce"),
            currency: "SAR",
            timezone: "Asia/Riyadh"
          }
        : {
            email: String(form.get("email") ?? ""),
            password: String(form.get("password") ?? "")
          };

    try {
      const result = await apiRequest<AuthResponse>(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(body)
      });

      window.localStorage.setItem(tokenStorageKey, result.token);
      setToken(result.token);
      setUser(result.user);
      setWorkspaces(result.workspaces ?? (result.workspace ? [result.workspace] : []));
      setStatus(mode === "register" ? "تم إنشاء الحساب" : "تم تسجيل الدخول");
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "تعذر إكمال العملية"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleWorkspaceSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    const form = new FormData(event.currentTarget);

    try {
      const workspace = await apiRequest<Workspace>("/workspaces", {
        method: "POST",
        body: JSON.stringify({
          name: String(form.get("workspaceName") ?? ""),
          businessType: String(form.get("businessType") ?? "Ecommerce"),
          currency: "SAR",
          timezone: "Asia/Riyadh"
        })
      });

      setWorkspaces((current) => [...current, workspace]);
      setStatus("تم إنشاء مساحة العمل");
      event.currentTarget.reset();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "تعذر إنشاء مساحة العمل"
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function logout() {
    window.localStorage.removeItem(tokenStorageKey);
    setToken(null);
    setUser(null);
    setWorkspaces([]);
    setStatus("تم تسجيل الخروج");
  }

  if (user && token) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-teal-700">
              <Building2 className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-base font-semibold text-slate-950">مساحات العمل</h3>
            </div>
            <p className="mt-2 text-sm text-slate-500">{user.name} · {user.email}</p>
          </div>
          <button
            className="h-9 rounded-md border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            type="button"
            onClick={logout}
          >
            خروج
          </button>
        </div>

        <div className="mt-4 grid gap-2">
          {workspaces.map((workspace) => (
            <div
              className="flex items-center justify-between gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2"
              key={workspace.id}
            >
              <span className="text-sm font-semibold text-slate-900">
                {workspace.name}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {workspace.businessType}
              </span>
            </div>
          ))}
        </div>

        <form className="mt-5 grid gap-3 sm:grid-cols-[1fr_150px_auto]" onSubmit={handleWorkspaceSubmit}>
          <input
            className="h-10 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
            name="workspaceName"
            placeholder="اسم المتجر"
            required
          />
          <select
            className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-600"
            name="businessType"
            defaultValue="Ecommerce"
          >
            <option value="Ecommerce">Ecommerce</option>
            <option value="Retail">Retail</option>
            <option value="Services">Services</option>
          </select>
          <button
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>إضافة</span>
          </button>
        </form>

        {status ? <p className="mt-3 text-sm font-medium text-slate-600">{status}</p> : null}
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-950">الحساب ومساحة العمل</h3>
          <p className="mt-1 text-sm text-slate-500">ابدأ بحساب مرتبط بمتجر واحد</p>
        </div>
        {mode === "register" ? (
          <UserPlus className="h-5 w-5 text-teal-700" aria-hidden="true" />
        ) : (
          <LogIn className="h-5 w-5 text-teal-700" aria-hidden="true" />
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 rounded-md border border-slate-200 bg-slate-50 p-1">
        <button
          className={`h-9 rounded px-3 text-sm font-semibold ${
            mode === "register" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
          }`}
          type="button"
          onClick={() => setMode("register")}
        >
          إنشاء
        </button>
        <button
          className={`h-9 rounded px-3 text-sm font-semibold ${
            mode === "login" ? "bg-white text-slate-950 shadow-sm" : "text-slate-500"
          }`}
          type="button"
          onClick={() => setMode("login")}
        >
          دخول
        </button>
      </div>

      <form className="mt-5 grid gap-3" onSubmit={handleAuthSubmit}>
        {mode === "register" ? (
          <>
            <input
              className="h-10 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
              name="name"
              placeholder="الاسم"
              required
            />
            <input
              className="h-10 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
              name="workspaceName"
              placeholder="اسم المتجر"
              required
            />
            <select
              className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-600"
              name="businessType"
              defaultValue="Ecommerce"
            >
              <option value="Ecommerce">Ecommerce</option>
              <option value="Retail">Retail</option>
              <option value="Services">Services</option>
            </select>
          </>
        ) : null}
        <input
          className="h-10 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
          name="email"
          placeholder="البريد الإلكتروني"
          required
          type="email"
        />
        <input
          className="h-10 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-teal-600"
          name="password"
          placeholder="كلمة المرور"
          required
          type="password"
          minLength={8}
        />
        <button
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-teal-700 px-3 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {mode === "register" ? (
            <UserPlus className="h-4 w-4" aria-hidden="true" />
          ) : (
            <LogIn className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{mode === "register" ? "إنشاء الحساب" : "تسجيل الدخول"}</span>
        </button>
      </form>

      {status ? <p className="mt-3 text-sm font-medium text-slate-600">{status}</p> : null}
    </section>
  );
}
