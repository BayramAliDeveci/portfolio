# Bayram Ali Deveci — Kişisel Vitrin Web Sitesi

**Next.js (App Router) + React + TypeScript + Tailwind CSS + Framer Motion** ile hazırlanmış, koyu temalı ve etkileşimli Bento Grid kişisel web sitesi.

## Proje Yapısı

- `MASTER_PROMPT.md` — Güncel (fotoğrafçılık ve favori oyunlar bölümü çıkarılmış) İngilizce Master Prompt.
- `src/config/profile.ts` — Tüm kişisel metinler, e-posta ve gizli sosyal medya linklerinin tek merkezi.
- `src/components/bento/` — Modüler Bento Grid bileşenleri (`HeroCard`, `AboutCard`, `VerstappenCard`, `GamingWasdCard`, `NowCard`, `SocialContactSection`, `Navbar`, `Toast`).
- `preview/index.html` — Node.js kurulumu olmadan tarayıcıda anında açıp görebileceğin birebir önizleme sürümü.

## Gizli Linklerini ve E-postanı Ekleme

`src/config/profile.ts` dosyasını açıp `[...]` şablonlarını kendi gerçek bilgilerinle değiştirmen yeterli:

```ts
emailAddress: "senin@mailin.com",
socials: [
  { id: "instagram", username: "@ball_iw", url: "https://instagram.com/..." },
  { id: "twitch", username: "bayyamm", url: "https://twitch.tv/..." },
  { id: "linkedin", username: "Bayram Ali Deveci", url: "https://linkedin.com/in/..." },
]
```

> Linkler şablon (`[...]`) olarak kaldığı sürece kartlara tıklandığında kullanıcı adın panoya kopyalanır ve bildirim gösterilir.

## Çalıştırma (Next.js)

Node.js (v18+) kuruluysa proje klasöründe:

```bash
npm install
npm run dev
```

Ardından tarayıcıda `http://localhost:3000` adresini açabilirsin.

## Anında Önizleme (Kurulumsuz)

Node.js kurulu değilse `preview/index.html` dosyasını çift tıklayarak doğrudan tarayıcında açabilirsin.
