"use client";

import { useState } from "react";
import { Mail, Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";

function EmailContact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="inline-flex items-stretch rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:shadow-sm">
      <a
        href={`mailto:${profile.email}`}
        className="inline-flex items-center gap-2 py-2.5 pl-5 pr-3 transition hover:text-blue-700"
      >
        <Mail size={16} className="text-blue-600" />
        {profile.email}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="メールアドレスをコピー"
        className="inline-flex items-center border-l border-slate-200 px-3 text-slate-400 transition hover:text-slate-700"
      >
        {copied ? (
          <Check size={14} className="text-green-500" />
        ) : (
          <Copy size={14} />
        )}
      </button>
    </div>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">
              Contact
            </h3>
            <EmailContact />
          </div>

          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-xs text-slate-400">
              &copy; 2027 壁谷悠成（かべたにゆうせい / Yusei Kabetani）
            </p>
            <p className="sr-only">
              壁谷悠成 壁谷 悠成 かべたにゆうせい かべたに ゆうせい KABETANI
              Yusei Yusei Kabetani ポートフォリオ
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
