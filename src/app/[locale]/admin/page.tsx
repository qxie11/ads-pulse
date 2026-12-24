"use client";

import { useState, useEffect, FormEvent } from "react";
import { SessionProvider, useSession, signIn, signOut } from "next-auth/react";
import {
  Lock,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Mail,
  ShieldAlert,
  LogOut,
} from "lucide-react";
import type { ExamSubmission } from "@/lib/exam-store";
import type { ContactLeadItem } from "@/lib/contact-store";

function AdminDashboard() {
  const { status } = useSession();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [leads, setLeads] = useState<ContactLeadItem[]>([]);
  const [tab, setTab] = useState<"exam" | "leads">("exam");
  const [loading, setLoading] = useState(false);

  async function fetchResults() {
    setLoading(true);
    try {
      const res = await fetch("/api/exam/results");
      if (res.ok) {
        const data = await res.json();
        setSubmissions(data.submissions ?? []);
        setLeads(data.leads ?? []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (status === "authenticated") {
      fetchResults();
    }
  }, [status]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await signIn("credentials", {
      login,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("Неверный логин или пароль администратора");
    } else {
      fetchResults();
    }
  }

  if (status === "loading") {
    return (
      <section className="bg-surface py-24 min-h-[75vh] flex items-center justify-center">
        <div className="font-mono text-sm text-slate-500">Загрузка сессии...</div>
      </section>
    );
  }

  return (
    <section className="bg-surface py-16 sm:py-24 min-h-[75vh]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {status !== "authenticated" ? (
          <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
              <Lock className="h-5 w-5 text-blue-300" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-bold text-navy">
              Админка экзамена
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Введите логин и пароль администратора (по умолчанию: <code>admin</code> / <code>123456</code>).
            </p>
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <input
                required
                type="text"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                placeholder="Логин"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-navy focus:border-accent focus:outline-none"
              />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Пароль"
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-navy focus:border-accent focus:outline-none"
              />
              {error && <p className="text-xs text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_0_#040A14] hover:bg-navy-800"
              >
                {loading ? "Вход..." : "Войти"}
              </button>
            </form>
          </div>
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-accent">
                  Admin Dashboard
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold text-navy">
                  Результаты экзамена ({submissions.length})
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={fetchResults}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-surface px-4 py-2 text-xs font-mono font-semibold text-navy hover:bg-slate-100"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                  Обновить
                </button>
                <button
                  type="button"
                  onClick={() => signOut({ redirect: false })}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-mono font-semibold text-slate-600 hover:text-red-600"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Выйти
                </button>
              </div>
            </div>

            <div className="mt-6 flex gap-2 border-b border-slate-200 pb-4">
              <button
                type="button"
                onClick={() => setTab("exam")}
                className={`rounded-xl px-4 py-2 text-xs font-mono font-semibold transition-colors ${
                  tab === "exam"
                    ? "bg-navy text-white"
                    : "bg-surface text-slate-600 hover:text-navy"
                }`}
              >
                Экзамен ({submissions.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("leads")}
                className={`rounded-xl px-4 py-2 text-xs font-mono font-semibold transition-colors ${
                  tab === "leads"
                    ? "bg-navy text-white"
                    : "bg-surface text-slate-600 hover:text-navy"
                }`}
              >
                Заявки с формы ({leads.length})
              </button>
            </div>

            {tab === "leads" ? (
              leads.length === 0 ? (
                <p className="py-12 text-center text-sm text-slate-500">
                  Пока нет заявок с контактной формы.
                </p>
              ) : (
                <div className="mt-6 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-mono uppercase text-slate-500">
                        <th className="py-3 pr-4">Имя</th>
                        <th className="py-3 pr-4">Email</th>
                        <th className="py-3 pr-4">Вертикаль</th>
                        <th className="py-3 pr-4">Гео</th>
                        <th className="py-3 pr-4">Бриф</th>
                        <th className="py-3">Дата</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {leads.map((l) => (
                        <tr key={l.id} className="hover:bg-surface/60">
                          <td className="py-3.5 pr-4 font-semibold text-navy">{l.name}</td>
                          <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">{l.email}</td>
                          <td className="py-3.5 pr-4 text-xs font-mono text-accent">{l.vertical}</td>
                          <td className="py-3.5 pr-4 text-xs text-slate-600">{l.geos}</td>
                          <td className="py-3.5 pr-4 text-xs text-slate-600 max-w-xs truncate">{l.brief}</td>
                          <td className="py-3.5 font-mono text-xs text-slate-500">
                            {new Date(l.createdAt).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : submissions.length === 0 ? (
              <p className="py-12 text-center text-sm text-slate-500">
                Пока нет зарегистрированных участников.
              </p>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-mono uppercase text-slate-500">
                      <th className="py-3 pr-4">Кандидат</th>
                      <th className="py-3 pr-4">Email</th>
                      <th className="py-3 pr-4">Письмо</th>
                      <th className="py-3 pr-4">Баллы</th>
                      <th className="py-3 pr-4">Статус</th>
                      <th className="py-3">Дата</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {submissions.map((s) => (
                      <tr key={s.id} className="hover:bg-surface/60">
                        <td className="py-3.5 pr-4 font-semibold text-navy">
                          {s.name}
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">
                          {s.email}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-mono ${
                              s.emailSent ? "text-emerald-600" : "text-slate-400"
                            }`}
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {s.emailSent ? "Отправлено" : "Лог"}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 font-mono font-semibold text-navy">
                          {s.score !== undefined
                            ? `${s.score}/${s.total} (${s.percentage}%)`
                            : "В процессе"}
                        </td>
                        <td className="py-3.5 pr-4">
                          {s.disqualified ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                              <ShieldAlert className="h-3.5 w-3.5" />
                              Аннулирован
                            </span>
                          ) : s.passed === undefined ? (
                            <span className="text-xs font-mono text-slate-400">
                              Ожидает
                            </span>
                          ) : s.passed ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Сдан
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                              <XCircle className="h-3.5 w-3.5" />
                              Не сдан
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 font-mono text-xs text-slate-500">
                          {new Date(s.submittedAt || s.registeredAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function AdminPage() {
  return (
    <SessionProvider>
      <AdminDashboard />
    </SessionProvider>
  );
}
