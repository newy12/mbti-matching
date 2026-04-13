"use client";
import Link from "next/link";
import { useEffect } from "react";

export default function DonePage() {
  useEffect(() => {
    sessionStorage.removeItem("answers");
  }, []);
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full card p-10 text-center">
        <div className="text-5xl mb-4">💌</div>
        <h1 className="text-2xl sm:text-3xl font-bold">신청이 완료됐어요!</h1>
        <p className="mt-3 text-slate-600 leading-relaxed">
          궁합이 좋은 이성을 운영자가 직접 찾아 연결해 드려요.
          <br />
          결과는 등록하신 인스타그램 DM으로 안내됩니다.
        </p>
        <Link href="/" className="btn-primary mt-8 inline-block">홈으로</Link>
      </div>
    </main>
  );
}
