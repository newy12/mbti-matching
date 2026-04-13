export const API = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export type Option = { text: string; score: string };
export type Question = { id: number; text: string; axis: "EI" | "SN" | "TF" | "JP"; optionA: Option; optionB: Option };
export type Compatibility = { mbti: string; best: string[]; good: string[]; description: string };

export async function fetchQuestions(): Promise<Question[]> {
  const r = await fetch(`${API}/api/questions`, { cache: "no-store" });
  if (!r.ok) throw new Error("질문을 불러오지 못했습니다");
  return r.json();
}

export async function fetchCompatibility(mbti: string): Promise<Compatibility> {
  const r = await fetch(`${API}/api/compatibility/${mbti}`, { cache: "no-store" });
  if (!r.ok) throw new Error("궁합 정보를 불러오지 못했습니다");
  return r.json();
}

export async function submitProfile(body: {
  name: string; birth: string; phoneNumber: string; gender: "MALE" | "FEMALE"; location: string;
  job: string; interests: string; instagramId: string; mbti: string;
}): Promise<{ id: number }> {
  const r = await fetch(`${API}/api/profiles`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error("프로필 저장에 실패했습니다");
  return r.json();
}

export async function sendVerifyCode(phoneNumber: string): Promise<void> {
  const r = await fetch(`${API}/api/verify/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phoneNumber }),
  });
  if (!r.ok) {
    let msg = "인증번호 발송에 실패했습니다";
    try {
      const data = await r.json();
      if (data?.message) msg = data.message;
    } catch {}
    throw new Error(msg);
  }
}

export async function checkVerifyCode(phoneNumber: string, code: string): Promise<boolean> {
  const r = await fetch(`${API}/api/verify/check`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phoneNumber, code }),
  });
  if (!r.ok) throw new Error("인증 확인에 실패했습니다");
  const data = await r.json();
  return !!data.verified;
}
