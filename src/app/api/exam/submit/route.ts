import { NextRequest, NextResponse } from "next/server";
import { EXAM_QUESTIONS } from "@/lib/exam-questions";
import { saveExamResult } from "@/lib/exam-store";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const candidateId = String(body?.candidateId ?? "");
    const answers = (body?.answers ?? {}) as Record<string, number>;
    const disqualified = Boolean(body?.disqualified);

    if (!candidateId) {
      return NextResponse.json({ error: "Missing candidateId" }, { status: 400 });
    }

    let score = 0;
    for (const q of EXAM_QUESTIONS) {
      if (answers[String(q.id)] === q.correctIndex) {
        score += 1;
      }
    }

    const saved = await saveExamResult(
      candidateId,
      score,
      EXAM_QUESTIONS.length,
      disqualified
    );
    if (!saved) {
      return NextResponse.json({ error: "Candidate not found" }, { status: 404 });
    }

    return NextResponse.json({
      score: saved.score,
      total: saved.total,
      percentage: saved.percentage,
      passed: saved.passed,
      disqualified: saved.disqualified,
    });
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }
}
