"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fetchCompatibility, type Compatibility } from "@/lib/api";

const LABELS: Record<string, string> = {
  INFP: "열정적인 중재자", ENFP: "재기발랄한 활동가", INFJ: "선의의 옹호자", ENFJ: "정의로운 사회운동가",
  INTJ: "용의주도한 전략가", ENTJ: "대담한 통솔자", INTP: "논리적인 사색가", ENTP: "뜨거운 논쟁가",
  ISFJ: "용감한 수호자", ESFJ: "사교적인 외교관", ISTJ: "청렴결백한 논리주의자", ESTJ: "엄격한 관리자",
  ISFP: "호기심 많은 예술가", ESFP: "자유로운 영혼의 연예인", ISTP: "만능 재주꾼", ESTP: "모험을 즐기는 사업가",
};

export default function ResultPage() {
  const router = useRouter();
  const [mbti, setMbti] = useState<string>("");
  const [c, setC] = useState<Compatibility | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const m = sessionStorage.getItem("mbti");
    if (!m) { router.replace("/test"); return; }
    setMbti(m);
    fetchCompatibility(m).then(setC).catch((e) => setErr(e.message));
  }, [router]);

  if (!mbti) return null;

  return (
    <main className="min-h-screen px-5 py-10 sm:py-16">
      <div className="max-w-2xl mx-auto">
        <div className="card p-8 sm:p-12 text-center">
          <div className="text-sm text-slate-500">당신의 MBTI는</div>
          <div className="mt-3 text-5xl sm:text-7xl font-extrabold bg-gradient-to-r from-brand-600 to-rose-400 bg-clip-text text-transparent tracking-wider">
            {mbti}
          </div>
          <div className="mt-3 text-lg font-semibold text-slate-700">
            {LABELS[mbti] || ""}
          </div>

          {err && <p className="mt-6 text-rose-500 text-sm">{err}</p>}
          {c && (
            <div className="mt-10 text-left">
              <h3 className="font-bold text-lg mb-3">💞 이런 이성과 잘 맞아요</h3>
              <div className="mb-5">
                <div className="text-xs font-semibold text-brand-600 mb-2">천생연분</div>
                <div className="flex flex-wrap gap-2">
                  {c.best.map((t) => (
                    <span key={t} className="px-4 py-2 rounded-full bg-gradient-to-r from-brand-500 to-rose-400 text-white font-bold shadow-soft">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-2">잘 맞는 편</div>
                <div className="flex flex-wrap gap-2">
                  {c.good.map((t) => (
                    <span key={t} className="px-4 py-2 rounded-full bg-rose-50 text-brand-700 font-semibold border border-rose-100">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-6 text-sm text-slate-500 leading-relaxed">{c.description}</p>
            </div>
          )}

          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register" className="btn-primary">프로필 등록하고 매칭 신청하기</Link>
            <Link href="/test" className="btn-ghost">다시 테스트하기</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
