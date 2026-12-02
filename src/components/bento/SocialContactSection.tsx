"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { PROFILE, SocialAccount, isConfiguredUrl } from "@/config/profile";
import { BentoCard } from "./BentoCard";
import { GitHubIcon, InstagramIcon, LinkedInIcon, TwitchIcon } from "./SocialIcons";

interface SocialContactSectionProps {
  onNotify: (message: string) => void;
}

export function SocialContactSection({ onNotify }: SocialContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSocialClick = async (account: SocialAccount) => {
    if (isConfiguredUrl(account.url)) {
      window.open(account.url, "_blank", "noopener,noreferrer");
      return;
    }

    try {
      await navigator.clipboard.writeText(account.username);
      onNotify(`${account.platform} kullanıcı adı "${account.username}" kopyalandı!`);
    } catch {
      onNotify(`${account.platform}: ${account.username}`);
    }
  };

  const handleCopyEmail = async () => {
    const emailValue = PROFILE.emailAddress.startsWith("[")
      ? PROFILE.emailPlaceholder
      : PROFILE.emailAddress;

    try {
      await navigator.clipboard.writeText(emailValue);
      onNotify(
        PROFILE.emailAddress.startsWith("[")
          ? "E-posta şablonu profile.ts dosyasından güncellenebilir."
          : `${emailValue} panoya kopyalandı!`
      );
    } catch {
      onNotify(emailValue);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Lütfen tüm alanları eksiksiz doldur.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Lütfen geçerli bir e-posta adresi gir.");
      return;
    }

    setError(null);
    setSubmitted(true);
    onNotify("Mesajın hazırlandı! Teşekkürler.");
    setName("");
    setEmail("");
    setMessage("");

    // Not: Gerçek gönderim için burayı Formspree, Resend veya kendi API endpoint'ine bağlayabilirsin.
  };

  const getSocialStyle = (id: SocialAccount["id"]) => {
    switch (id) {
      case "github":
        return {
          icon: <GitHubIcon className="h-5 w-5" />,
          badge: "text-slate-100 bg-white/10 border-white/20",
          hover: "hover:border-white/35 hover:bg-white/[0.06]",
        };
      case "instagram":
        return {
          icon: <InstagramIcon className="h-5 w-5" />,
          badge: "text-rose-400 bg-rose-500/10 border-rose-500/25",
          hover: "hover:border-rose-500/40 hover:bg-rose-500/[0.06]",
        };
      case "twitch":
        return {
          icon: <TwitchIcon className="h-5 w-5" />,
          badge: "text-purple-400 bg-purple-500/10 border-purple-500/25",
          hover: "hover:border-purple-500/40 hover:bg-purple-500/[0.06]",
        };
      case "linkedin":
        return {
          icon: <LinkedInIcon className="h-5 w-5" />,
          badge: "text-sky-400 bg-sky-500/10 border-sky-500/25",
          hover: "hover:border-sky-500/40 hover:bg-sky-500/[0.06]",
        };
    }
  };

  return (
    <>
      {/* Left: Social Media Handles Card (5 cols) */}
      <BentoCard
        id="sosyal"
        delay={0.34}
        className="lg:col-span-5 flex flex-col justify-between"
      >
        <div className="space-y-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
              07 // SOSYAL MEDYA
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Beni Buralarda Bul
            </h2>
            <p className="text-sm text-slate-400">
              Kullanıcı adlarına tıklayarak panoya kopyalayabilirsin.
            </p>
          </div>

          <div className="space-y-3">
            {PROFILE.socials.map((account) => {
              const style = getSocialStyle(account.id);
              const configured = isConfiguredUrl(account.url);

              return (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => handleSocialClick(account)}
                  className={`group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#0D1017] p-4 text-left transition ${style.hover} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.badge}`}
                    >
                      {style.icon}
                    </span>
                    <div>
                      <div className="text-xs font-medium text-slate-400">
                        {account.platform}
                      </div>
                      <div className="font-mono text-sm font-semibold text-white">
                        {account.username}
                      </div>
                      <div className="text-xs text-slate-500">
                        {account.description}
                      </div>
                    </div>
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition group-hover:border-white/20 group-hover:text-white">
                    {configured ? (
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </BentoCard>

      {/* Right: Quick Contact Form Card (7 cols) */}
      <BentoCard
        id="iletisim"
        delay={0.4}
        className="lg:col-span-7 flex flex-col justify-between"
      >
        <div className="space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-solar">
                08 // İLETİŞİM
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                Bir Selam Bırak
              </h2>
              <p className="text-sm text-slate-400">
                Proje fikri, iş birliği veya sadece sohbet etmek için yazabilirsin.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-slate-200 transition hover:border-crimson/40 hover:bg-crimson/10 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-crimson" />
              <span>
                {PROFILE.emailAddress.startsWith("[")
                  ? PROFILE.emailPlaceholder
                  : PROFILE.emailAddress}
              </span>
              <Copy className="h-3 w-3 opacity-60" />
            </button>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-10 text-center"
            >
              <CheckCircle2 className="h-10 w-10 text-emerald-400" />
              <div className="font-display text-xl font-bold text-white">
                Mesajın ulaştı!
              </div>
              <p className="max-w-md text-sm text-slate-300">
                Yazdığın için teşekkürler. En kısa sürede dönüş yapacağım.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                Yeni Mesaj Yaz
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-300">Adın</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Adın nedir?"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0E14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-crimson focus:outline-none focus:ring-2 focus:ring-crimson/25"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-300">E-posta</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@mail.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0E14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-crimson focus:outline-none focus:ring-2 focus:ring-crimson/25"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-300">Mesajın</span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Aklındaki fikri veya mesajını buraya yaz..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0B0E14] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:border-crimson focus:outline-none focus:ring-2 focus:ring-crimson/25"
                />
              </label>

              {error && (
                <p className="text-xs font-medium text-crimson" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-slate-500">
                  Form bağlantısı: src/config/profile.ts
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-crimson/25 transition hover:bg-[#ff3652] hover:shadow-crimson/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
                >
                  <span>Mesaj Gönder</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </BentoCard>
    </>
  );
}
