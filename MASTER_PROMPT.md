# MASTER PROMPT: Dark Interactive Independent-Block Showcase for Bayram Ali Deveci

## 1. Role & Objective
Act as a Principal Creative Technologist & Senior Next.js Frontend Engineer. Build a dark, bold, high-contrast **Independent-Block Personal Showcase** for **Bayram Ali Deveci** with an interactive **F1 Pitwall** featuring a reaction test, a 5-second Pit Stop click speed test, and a shared username leaderboard.

**LANGUAGE & SCOPE RULES:**
- All code in English; **100% of user-facing website copy in natural, modern Turkish** with full Turkish glyph support (`ç, ğ, ı, İ, ö, ş, ü`).
- **DO NOT include** photography/camera sections, favorite games lists, WASD mini-games, or a contact form.

---

## 2. Tech Stack, Palette & Typography
- **Stack:** Next.js (App Router + `/api/leaderboard` Route Handler) + React + TypeScript + Tailwind CSS + Framer Motion + `lucide-react`
- **Typography (`next/font/google`, `subsets: ["latin", "latin-ext"]`):**
  - Display: `Space Grotesk`
  - Body: `Plus Jakarta Sans`
  - Mono / Telemetry: `JetBrains Mono`
- **Palette:** Deep obsidian canvas `#0A0C10` with subtle dot grid & top crimson/amber radial glow, elevated card surface `#12161F` with hairline borders, soft lift shadow & mouse-tracking spotlight hover, Racing Crimson `#FF2442`, Solar Orange `#FF6B00`, Telemetry Cyan `#38BDF8`, Volt Lime `#D9FF00`.
- **Single Config Source:** `src/config/profile.ts` holds all copy, CV data, and verified social URLs.

---

## 3. Verified Profile, CV & Working Links
- **Name:** Bayram Ali Deveci
- **Education:** OSTİM Teknik Üniversitesi — Yazılım Mühendisliği 2. Sınıf (`2024 – Devam`), Ankara
- **Experiences:**
  - **Robotum Bilişim** — Yazılım & Eğitim Stajyeri (`Haziran 2026`, Staj)
  - **Huawei Student Developers (HSD)** — Proje Takımı Üyesi (`Güncel`, Topluluk)
  - **HSD OSTİM Hackathon** — Organizasyon & Katılımcı (`Aralık 2024`, Hackathon)
- **Skills & Languages:** `Python`, `Django`, `HTML`, `CSS`, `Backend`, `Frontend`, `Oyun Geliştirme`, `Algoritmalar`, `Robotik Yazılım` | `Türkçe`, `İngilizce`
- **GOAT:** Max Verstappen (#1)
- **Working Social Links (`target="_blank" rel="noopener noreferrer"`):**
  - **GitHub (`@BayramAliDeveci`):** `https://github.com/BayramAliDeveci`
  - **LinkedIn (`Bayram Ali Deveci`):** `https://www.linkedin.com/in/bayram-ali-deveci-0a6b14386/`
  - **Instagram (`@ball_iw`):** `https://www.instagram.com/ball_iw/?hl=tr`
  - **Twitch (`bayyamm`):** `https://www.twitch.tv/bayyamm`
  - **Email:** `bayramalid329@gmail.com` (`mailto:` + copy button; keep phone number private)

---

## 4. Independent-Block Layout Architecture (Zero Forced Stretching)
- **Sticky Glass Navbar:** `BA. Bayram Ali`, jump links (`Hakkımda`, `Deneyim`, `Formula 1`, `Sosyal Medya`), live Ankara clock (`ANK HH:MM`).
- **Top Independent 2-Column Masonry Stack (`7fr / 5fr`, `items-start`, generous `24px` gap):**
  - Left column: **Hero Identity Card** + **Deneyim & Topluluk (`Yolculuğum`)** — each card keeps its own natural height with no artificial stretching!
  - Right column: **Hakkımda (`Kısa Hikâyem`)** + **Yetenekler & Altyapı (`Teknik Odak`)**.
- **Full-Width F1 Pitwall (`Max Verstappen #1`):**
  - Carbon texture, `DRS KAPALI / DRS AÇIK` toggle, 20-segment live RPM telemetry strip.
  - **3-Panel Interactive Arena:**
    1. **Start Refleks Testi:** 5 red start lights -> random lights out -> millisecond reaction time + early start penalty.
    2. **Pit Stop Hız Testi (5 sn):** Fast-click tactile pad with live countdown progress bar, total clicks & clicks/second (CPS) calculation, and RPM feedback.
    3. **Ortak Sıralama Tablosu (`Refleks` / `Pit Stop`):** Visitors enter a username (`2–16` chars), play either game, and their best score is saved to `/api/leaderboard` (with graceful `localStorage` fallback if offline), highlighting their row and showing top 10 pilots.
- **Full-Width Sosyal Medya (`Beni Buralarda Bul`):**
  - 4-column responsive grid of real working profile cards (GitHub, LinkedIn, Instagram, Twitch) + clickable `mailto:` & copy email bar in the header.
