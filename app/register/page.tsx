"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { submitProfile, sendVerifyCode, checkVerifyCode } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [mbti, setMbti] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "", birth: "", phoneNumber: "", gender: "FEMALE" as "MALE" | "FEMALE",
    location: "", job: "", interests: "", instagramId: "",
  });

  const [codeSent, setCodeSent] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [leftSec, setLeftSec] = useState(0);
  const [phoneMsg, setPhoneMsg] = useState<{ type: "info" | "error" | "success"; text: string } | null>(null);

  useEffect(() => {
    if (leftSec <= 0) return;
    const t = setInterval(() => setLeftSec((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [leftSec]);

  const sendCode = async () => {
    const phone = form.phoneNumber.trim();
    if (!/^01[0-9]-?\d{3,4}-?\d{4}$/.test(phone)) {
      setPhoneMsg({ type: "error", text: "올바른 전화번호 형식이 아니에요" });
      return;
    }
    setSending(true);
    setPhoneMsg(null);
    try {
      await sendVerifyCode(phone);
      setCodeSent(true);
      setVerified(false);
      setCodeInput("");
      setLeftSec(180);
      setPhoneMsg({ type: "info", text: "인증번호를 발송했어요. 문자를 확인해 주세요." });
    } catch (e: any) {
      setPhoneMsg({ type: "error", text: e?.message || "인증번호 발송에 실패했어요" });
    } finally {
      setSending(false);
    }
  };

  const verifyCode = async () => {
    if (!codeSent) return;
    setVerifying(true);
    try {
      if (leftSec <= 0) {
        setPhoneMsg({ type: "error", text: "인증번호가 만료됐어요. 다시 요청해 주세요." });
        return;
      }
      const ok = await checkVerifyCode(form.phoneNumber.trim(), codeInput.trim());
      if (!ok) {
        setPhoneMsg({ type: "error", text: "인증번호가 일치하지 않아요" });
        return;
      }
      setVerified(true);
      setLeftSec(0);
      setPhoneMsg({ type: "success", text: "인증이 완료됐어요" });
    } catch (e: any) {
      setPhoneMsg({ type: "error", text: e?.message || "인증 확인에 실패했어요" });
    } finally {
      setVerifying(false);
    }
  };

  const fmtTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const formatPhone = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length < 4) return d;
    if (d.length < 8) return `${d.slice(0, 3)}-${d.slice(3)}`;
    return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  };

  useEffect(() => {
    const m = sessionStorage.getItem("mbti");
    if (!m) router.replace("/quiz");
    else setMbti(m);
  }, [router]);

  const update = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verified) {
      setErr("전화번호 인증을 완료해 주세요");
      return;
    }
    setErr(null);
    setSubmitting(true);
    try {
      await submitProfile({
        name: form.name.trim(),
        birth: form.birth,
        phoneNumber: form.phoneNumber.trim(),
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
            <Field label="생년월일" required>
              <input required type="date" max={new Date().toISOString().slice(0,10)} value={form.birth} onChange={(e) => update("birth", e.target.value)} className={inputCls} />
            </Field>
            <Field label="전화번호" required>
              <div className="flex gap-2">
                <input
                  required
                  type="tel"
                  value={form.phoneNumber}
                  onChange={(e) => {
                    update("phoneNumber", formatPhone(e.target.value));
                    if (verified) setVerified(false);
                    if (codeSent) setCodeSent(false);
                    setPhoneMsg(null);
                  }}
                  disabled={verified}
                  className={`${inputCls} flex-1 disabled:bg-slate-50 disabled:text-slate-500`}
                  placeholder="010-1234-5678"
                  maxLength={13}
                />
                <button
                  type="button"
                  onClick={sendCode}
                  disabled={sending || verified || (codeSent && leftSec > 150)}
                  className="h-[46px] px-4 rounded-xl border border-brand-500 text-brand-600 font-semibold whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-50 transition"
                >
                  {verified ? "인증 완료" : sending ? "발송 중…" : codeSent ? "재전송" : "인증번호 받기"}
                </button>
              </div>
              {codeSent && !verified && (
                <div className="mt-2 flex gap-2">
                  <div className="relative flex-1">
                    <input
                      inputMode="numeric"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      className={inputCls}
                      placeholder="인증번호 6자리"
                      maxLength={6}
                    />
                    {leftSec > 0 && (
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-brand-500 tabular-nums">
                        {fmtTime(leftSec)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={verifyCode}
                    disabled={verifying || codeInput.length !== 6}
                    className="h-[46px] px-4 rounded-xl bg-brand-500 text-white font-semibold whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-600 transition"
                  >
                    {verifying ? "확인 중…" : "확인"}
                  </button>
                </div>
              )}
              {phoneMsg && (
                <p
                  className={`mt-2 text-sm ${
                    phoneMsg.type === "error"
                      ? "text-rose-500"
                      : phoneMsg.type === "success"
                      ? "text-emerald-600"
                      : "text-slate-500"
                  }`}
                >
                  {phoneMsg.text}
                </p>
              )}
            </Field>
            <div className="grid grid-cols-1 gap-4">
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

            <button type="submit" disabled={submitting || !verified} className="btn-primary w-full !py-4 text-lg disabled:opacity-60">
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
