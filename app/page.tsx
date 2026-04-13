import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-3xl">
        <div className="card p-8 sm:p-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-sm font-semibold mb-6">
            <span>💘</span> MBTI 매칭 소개팅
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-brand-600 to-rose-400 bg-clip-text text-transparent leading-tight">
            내 성향과 잘 맞는 이성,
            <br />
            16문항으로 찾아드려요
          </h1>
          <p className="mt-6 text-slate-600 sm:text-lg leading-relaxed">
            짧은 MBTI 테스트로 당신의 유형을 알려드리고,
            <br className="hidden sm:block" />
            궁합이 잘 맞는 이성 유형까지 안내해 드립니다.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/quiz" className="btn-primary text-lg">
              테스트 시작하기 →
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {[
              { icon: "🧭", title: "16문항", desc: "4분이면 완료" },
              { icon: "💞", title: "궁합 안내", desc: "잘 맞는 유형 추천" },
              { icon: "✍️", title: "간편 등록", desc: "로그인 없이 신청" },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl bg-white/70 border border-rose-100 p-4">
                <div className="text-2xl">{f.icon}</div>
                <div className="mt-2 font-semibold">{f.title}</div>
                <div className="text-sm text-slate-500">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
