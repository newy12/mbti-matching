"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { submitProfile } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [mbti, setMbti] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "", age: "", gender: "FEMALE" as "MALE" | "FEMALE",
    location: "", job: "", interests: "", instagramId: "",
  });

  useEffect(() => {
    const m = sessionStorage.getItem("mbti");
    if (!m) router.replace("/test");
    else setMbti(m);
  }, [router]);

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setSubmitting(true);
    try {
      await submitProfile({
        name: form.name.trim(),
        age: Number(form.age),
        gender: form.gender,
        location: form.location.trim(),
        job: form.job.trim(),
        interests: form.interests.trim(),
        instagramId: form.instagramId.trim(),
        mbti,
      });
      router.push("/done");
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "오류가 발생했어요");
    } finally {
      setSubmitting(false);
    }
  };

  if (!mbti) return null;

  return (
    <main className="min-h-screen px-5 py-10 sm:py-16">
      <div className="max-w-xl mx-auto">
        <div className="card p-6 sm:p-10">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold">프로필 등록</h1>
            <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-sm font-bold">{mbti}</span>
          </div>
          <p className="text-sm text-slate-500 mb-8">
            운영자가 궁합이 좋은 이성을 수동으로 연결해 드려요. 모든 항목은 성사시에만 열람됩니다.
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <Field label="이름" required>
              <input required value={form.name} onChange={(e) => update("name", e.target.value)} className={inputCls} placeholder="홍길동" maxLength={50} />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="나이" required>
                <input required type="number" min={18} max={99} value={form.age} onChange={(e) => update("age", e.target.value)} className={inputCls} placeholder="28" />
              </Field>
              <Field label="성별" required>
                <div className="flex gap-2">
                  {(["FEMALE", "MALE"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => update("gender", g)}
                      className={`flex-1 h-[46px] rounded-xl border font-semibold transition ${
                        form.gender === g
                          ? "bg-brand-500 text-white border-brand-500"
                          : "bg-white border-rose-100 text-slate-500 hover:border-brand-300"
                      }`}
                    >
                      {g === "FEMALE" ? "여성" : "남성"}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
            <Field label="사는 곳" required>
              <input required value={form.location} onChange={(e) => update("location", e.target.value)} className={inputCls} placeholder="서울 마포구" maxLength={100} />
            </Field>
            <Field label="직업" required>
              <input required value={form.job} onChange={(e) => update("job", e.target.value)} className={inputCls} placeholder="디자이너" maxLength={100} />
            </Field>
            <Field label="관심사" hint="쉼표로 구분해 주세요">
              <input value={form.interests} onChange={(e) => update("interests", e.target.value)} className={inputCls} placeholder="영화, 카페, 러닝" maxLength={500} />
            </Field>
            <Field label="인스타그램 ID" required>
              <input required value={form.instagramId} onChange={(e) => update("instagramId", e.target.value)} className={inputCls} placeholder="@없이 입력" maxLength={50} />
            </Field>

            {err && <p className="text-sm text-rose-500">{err}</p>}

            <button type="submit" disabled={submitting} className="btn-primary w-full !py-4 text-lg">
              {submitting ? "제출 중…" : "매칭 신청 완료하기"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

const inputCls =
  "w-full h-[46px] px-4 rounded-xl border border-rose-100 bg-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition";

function Field({ label, children, required, hint }: { label: string; children: React.ReactNode; required?: boolean; hint?: string }) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center gap-1 text-sm font-semibold text-slate-700">
        {label} {required && <span className="text-brand-500">*</span>}
        {hint && <span className="text-xs font-normal text-slate-400 ml-1">· {hint}</span>}
      </div>
      {children}
    </label>
  );
}
