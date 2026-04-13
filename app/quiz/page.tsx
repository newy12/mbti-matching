"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchQuestions, type Question } from "@/lib/api";
import { computeMbti } from "@/lib/mbti";

export default function TestPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [suppressHover, setSuppressHover] = useState(false);

  useEffect(() => {
    fetchQuestions().then(setQuestions).catch((e) => setErr(e.message));
  }, []);

  if (err) return <ErrorState message={err} />;
  if (!questions.length)
    return <div className="min-h-screen flex items-center justify-center text-slate-500">불러오는 중…</div>;

  const q = questions[idx];
  const total = questions.length;
  const progress = Math.round(((idx) / total) * 100);

  const choose = (score: string) => {
    const next = [...answers.slice(0, idx), score];
    setAnswers(next);
    setSuppressHover(true);
    if (idx + 1 >= total) {
      const mbti = computeMbti(next);
      sessionStorage.setItem("mbti", mbti);
      sessionStorage.setItem("answers", JSON.stringify(next));
      router.push("/result");
    } else {
      setIdx(idx + 1);
    }
  };

  return (
    <main
      className="min-h-screen px-5 py-10 sm:py-16"
      onMouseMove={() => { if (suppressHover) setSuppressHover(false); }}
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between text-sm text-slate-500 mb-3">
          <span>질문 {idx + 1} / {total}</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-rose-100 overflow-hidden mb-8">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-rose-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div key={q.id} className="card p-6 sm:p-10 animate-[fadeIn_.35s_ease-out]">
          <div className="text-xs font-semibold text-brand-500 tracking-widest mb-3">
            {q.axis}
          </div>
          <h2 className="text-xl sm:text-2xl font-bold leading-snug">{q.text}</h2>
          <div className="mt-8 grid gap-3">
            <button
              onClick={(e) => { e.currentTarget.blur(); choose(q.optionA.score); }}
              className={`group w-full text-left p-5 rounded-2xl border border-rose-100 bg-white focus:outline-none transition ${suppressHover ? "pointer-events-none" : "hover:border-brand-400 hover:shadow-soft"}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-brand-50 text-brand-600 font-bold">A</span>
                <span className="font-medium">{q.optionA.text}</span>
              </div>
            </button>
            <button
              onClick={(e) => { e.currentTarget.blur(); choose(q.optionB.score); }}
              className={`group w-full text-left p-5 rounded-2xl border border-rose-100 bg-white focus:outline-none transition ${suppressHover ? "pointer-events-none" : "hover:border-brand-400 hover:shadow-soft"}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-brand-50 text-brand-600 font-bold">B</span>
                <span className="font-medium">{q.optionB.text}</span>
              </div>
            </button>
          </div>
          {idx > 0 && (
            <button
              onClick={() => setIdx(idx - 1)}
              className="mt-6 text-sm text-slate-500 hover:text-brand-600"
            >
              ← 이전 질문
            </button>
          )}
        </div>
      </div>
      <style>{`@keyframes fadeIn {from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </main>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="card p-8 text-center max-w-md">
        <div className="text-3xl mb-2">⚠️</div>
        <p className="text-slate-600">{message}</p>
        <p className="mt-2 text-sm text-slate-400">백엔드 서버가 실행 중인지 확인해 주세요.</p>
      </div>
    </div>
  );
}
