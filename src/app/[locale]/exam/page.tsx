"use client";

import { useState, useEffect, FormEvent, Suspense } from "react";
import { useSearchParams, useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  Award,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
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

function ExamContent() {
  const searchParams = useSearchParams();
  const params = useParams();
  const token = searchParams.get("token");
  const locale = String(params?.locale ?? "ru");

  const [candidate, setCandidate] = useState<Candidate | null>(
    token ? { candidateId: token, name: "Кандидат", email: "", emailSent: true } : null
  );
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [regError, setRegError] = useState("");
  const [loading, setLoading] = useState(false);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ExamResult | null>(null);
  const [violations, setViolations] = useState(0);
  const [disqualified, setDisqualified] = useState(false);

  // Anti-cheat: block copy/paste/contextmenu & detect tab switch
  useEffect(() => {
    if (!candidate || result || disqualified) return;

    const prevent = (e: Event) => e.preventDefault();
    const onVisibility = () => {
      if (document.hidden) {
        setViolations((v) => {
          const next = v + 1;
          if (next >= 2) {
            setDisqualified(true);
            fetch("/api/exam/submit", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                candidateId: candidate.candidateId,
                answers,
                disqualified: true,
              }),
            }).catch(() => {});
          }
          return next;
        });
      }
    };

    document.addEventListener("copy", prevent);
    document.addEventListener("cut", prevent);
    document.addEventListener("paste", prevent);
    document.addEventListener("contextmenu", prevent);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("copy", prevent);
      document.removeEventListener("cut", prevent);
      document.removeEventListener("paste", prevent);
      document.removeEventListener("contextmenu", prevent);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [candidate, result, disqualified]);

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setRegError("");
    setLoading(true);
    try {
      const res = await fetch("/api/exam/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, locale }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRegError(data.error || "Ошибка регистрации");
      } else {
        setRegisteredEmail(data.email || email);
      }
    } catch {
      setRegError("Ошибка сети");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitExam() {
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
      }
    } finally {
      setLoading(false);
    }
  }

  const currentQ = EXAM_QUESTIONS[step];
  const selectedOpt = currentQ ? answers[String(currentQ.id)] : undefined;
  const progress = Math.round(((step + 1) / EXAM_QUESTIONS.length) * 100);

  return (
    <section className="min-h-[80vh] bg-surface py-14 sm:py-20 select-none">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {registeredEmail ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg rounded-3xl border border-blue-200 bg-white p-8 sm:p-10 text-center shadow-xl"
          >
            <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
            <h1 className="mt-4 font-display text-2xl font-bold text-navy">
              Проверьте вашу почту
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              Мы отправили персональную ссылку для прохождения экзамена на{" "}
              <strong>{registeredEmail}</strong>. Перейдите по ссылке из письма,
              чтобы начать тест.
            </p>
          </motion.div>
        ) : !candidate ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xl"
          >
            <p className="text-xs font-mono uppercase tracking-widest text-accent">
              Ads Pulse Academy
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-navy">
              Регистрация на экзамен
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              30 вопросов, пошаговый режим. Запрещено копирование и переключение вкладок.
              Подтверждение придёт на ваш email.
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-[0_5px_0_#040A14] transition-all hover:-translate-y-0.5 hover:bg-navy-800 active:translate-y-0.5 disabled:opacity-60"
              >
                {loading ? "Регистрация..." : "Начать экзамен"}
                <Send className="h-4 w-4 text-blue-300" />
              </button>
            </form>
          </motion.div>
        ) : disqualified ? (
          <div className="rounded-3xl border border-red-200 bg-white p-8 sm:p-12 text-center shadow-xl">
            <ShieldAlert className="mx-auto h-14 w-14 text-red-600" />
            <h1 className="mt-4 font-display text-3xl font-bold text-navy">
              Экзамен аннулирован
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              Зафиксировано повторное переключение вкладки. Попытка завершена досрочно.
            </p>
          </div>
        ) : result ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-xl"
          >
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
          </motion.div>
        ) : (
          <div>
            {/* Top Status & Progress */}
            <div className="mb-6 rounded-2xl border border-slate-200 bg-navy p-5 text-white shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-blue-300">
                  <CheckCircle2 className="h-4 w-4" />
                  {candidate.name}
                </span>
                <span>
                  Вопрос {step + 1} из {EXAM_QUESTIONS.length} ({progress}%)
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-blue-500"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              {violations > 0 && (
                <p className="mt-3 flex items-center gap-1.5 text-xs font-mono text-amber-300">
                  <ShieldAlert className="h-4 w-4" />
                  Предупреждение: не переключайте вкладку! Следующее нарушение аннулирует тест.
                </p>
              )}
            </div>

            {/* Step-by-step Animated Question Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xl"
              >
                <div className="font-mono text-xs uppercase tracking-widest text-accent">
                  Question {String(currentQ.id).padStart(2, "0")}
                </div>
                <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold text-navy">
                  {currentQ.question}
                </h2>

                <div className="mt-6 space-y-3">
                  {currentQ.options.map((opt, optIdx) => {
                    const checked = selectedOpt === optIdx;
                    const letter = ["A", "B", "C", "D"][optIdx];
                    return (
                      <motion.button
                        key={optIdx}
                        type="button"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [String(currentQ.id)]: optIdx,
                          }))
                        }
                        className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left text-sm transition-all ${
                          checked
                            ? "border-accent bg-navy text-white shadow-[0_6px_20px_-6px_rgba(29,78,216,0.45)]"
                            : "border-slate-200 bg-surface text-navy hover:border-blue-300 hover:bg-white"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                            checked
                              ? "bg-blue-500 text-white"
                              : "bg-white text-accent border border-slate-200"
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="pt-0.5">{opt}</span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    disabled={step === 0}
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy disabled:opacity-40 hover:bg-surface"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Назад
                  </button>

                  {step < EXAM_QUESTIONS.length - 1 ? (
                    <button
                      type="button"
                      disabled={selectedOpt === undefined}
                      onClick={() => setStep((s) => s + 1)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_0_#040A14] disabled:opacity-40 hover:bg-navy-800"
                    >
                      Далее
                      <ArrowRight className="h-4 w-4 text-blue-300" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={loading || selectedOpt === undefined}
                      onClick={handleSubmitExam}
                      className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_0_#1E3A8A] disabled:opacity-40 hover:bg-accent-hover"
                    >
                      {loading ? "Проверка..." : "Завершить экзамен"}
                      <CheckCircle2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ExamPage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh] bg-surface" />}>
      <ExamContent />
    </Suspense>
  );
}
