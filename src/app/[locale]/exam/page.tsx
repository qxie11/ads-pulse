"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, AlertCircle, Send, Award } from "lucide-react";
import { EXAM_QUESTIONS } from "@/lib/exam-questions";

interface Candidate {
  candidateId: string;
  name: string;
  email: string;
  emailSent: boolean;
}

interface ExamResult {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
}

export default function ExamPage() {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [regError, setRegError] = useState("");
  const [loading, setLoading] = useState(false);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ExamResult | null>(null);

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setRegError("");
    setLoading(true);
    try {
      const res = await fetch("/api/exam/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRegError(data.error || "Ошибка регистрации");
      } else {
        setCandidate(data);
      }
    } catch {
      setRegError("Ошибка сети");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitExam(e: FormEvent) {
    e.preventDefault();
    if (!candidate) return;
    setLoading(true);
    try {
      const res = await fetch("/api/exam/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ candidateId: candidate.candidateId, answers }),
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } finally {
      setLoading(false);
    }
  }

  const answeredCount = Object.keys(answers).length;

  return (
    <section className="bg-surface py-16 sm:py-24 min-h-[75vh]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {!candidate ? (
          <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm">
            <p className="text-xs font-mono uppercase tracking-widest text-accent">
              Ads Pulse Academy
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-navy">
              Регистрация на экзамен
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              Доступ к тесту из 30 вопросов открывается только после регистрации.
              Подтверждение будет отправлено на ваш email.
            </p>

            <form onSubmit={handleRegister} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                  Имя и фамилия *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-mono uppercase tracking-wider text-slate-500">
                  Email *
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.eu"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy focus:border-accent focus:outline-none"
                />
              </div>

              {regError && (
                <p className="flex items-center gap-1.5 text-xs text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  {regError}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-[0_4px_0_#040A14] transition-all hover:bg-navy-800 disabled:opacity-60"
              >
                {loading ? "Регистрация..." : "Зарегистрироваться и начать тест"}
                <Send className="h-4 w-4 text-blue-300" />
              </button>
            </form>
          </div>
        ) : result ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-sm">
            <Award
              className={`mx-auto h-14 w-14 ${
                result.passed ? "text-accent" : "text-amber-500"
              }`}
            />
            <h1 className="mt-4 font-display text-3xl font-bold text-navy">
              {result.passed ? "Экзамен сдан!" : "Экзамен не сдан"}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Кандидат: <strong>{candidate.name}</strong> ({candidate.email})
            </p>
            <div className="mt-6 inline-flex items-baseline gap-2 rounded-2xl border border-slate-200 bg-surface px-8 py-4">
              <span className="font-display text-4xl font-bold text-navy">
                {result.score} / {result.total}
              </span>
              <span className="font-mono text-lg text-accent">
                ({result.percentage}%)
              </span>
            </div>
            <p className="mt-4 text-xs font-mono text-slate-500">
              Результат сохранён в системе и доступен администратору.
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-accent">
                  <CheckCircle2 className="h-4 w-4" />
                  {candidate.emailSent
                    ? `Подтверждение отправлено на ${candidate.email}`
                    : `Зарегистрирован: ${candidate.email}`}
                </div>
                <h1 className="mt-1 font-display text-2xl font-bold text-navy">
                  Экзамен: Media Buying &amp; Performance (30 вопросов)
                </h1>
              </div>
              <div className="font-mono text-sm font-semibold text-navy bg-surface px-4 py-2 rounded-xl border border-slate-200">
                Отвечено: {answeredCount} / {EXAM_QUESTIONS.length}
              </div>
            </div>

            <form onSubmit={handleSubmitExam} className="space-y-6">
              {EXAM_QUESTIONS.map((q) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="font-display text-base font-semibold text-navy">
                    <span className="mr-2 font-mono text-accent">
                      {String(q.id).padStart(2, "0")}.
                    </span>
                    {q.question}
                  </div>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const checked = answers[String(q.id)] === optIdx;
                      const letter = ["A", "B", "C", "D"][optIdx];
                      return (
                        <label
                          key={optIdx}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-all ${
                            checked
                              ? "border-accent bg-accent-light text-navy font-medium"
                              : "border-slate-200 bg-surface text-slate-700 hover:border-blue-300"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${q.id}`}
                            checked={checked}
                            onChange={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [String(q.id)]: optIdx,
                              }))
                            }
                            className="mt-0.5 accent-blue-700"
                          />
                          <span>
                            <strong className="font-mono mr-1.5">{letter})</strong>
                            {opt}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}

              <button
                type="submit"
                disabled={loading || answeredCount < EXAM_QUESTIONS.length}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-8 py-4 text-sm font-semibold text-white shadow-[0_5px_0_#040A14] transition-all hover:bg-navy-800 disabled:opacity-50"
              >
                {loading
                  ? "Проверка..."
                  : answeredCount < EXAM_QUESTIONS.length
                  ? `Ответьте на все вопросы (${answeredCount}/${EXAM_QUESTIONS.length})`
                  : "Завершить экзамен"}
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
