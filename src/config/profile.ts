export interface SocialAccount {
  id: "github" | "linkedin" | "instagram" | "twitch";
  platform: string;
  username: string;
  url: string;
  description: string;
}

export interface VibeTrait {
  id: string;
  label: string;
  note: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  tag: string;
}

export const PROFILE = {
  fullName: "Bayram Ali Deveci",
  shortName: "Bayram Ali",
  monogram: "BA",
  university: "OSTİM Teknik Üniversitesi",
  department: "Yazılım Mühendisliği",
  grade: "2. Sınıf",
  educationPeriod: "2024 – Devam",
  location: "Ankara, Türkiye",
  timezone: "Europe/Istanbul",
  heroBadge: "OSTİM Teknik Üniversitesi • Yazılım Müh. 2. Sınıf",
  heroTagline:
    "Oyun geliştirme, backend ve frontend disiplinlerini birleştirerek ölçeklenebilir, yüksek performanslı ve karakterli dijital deneyimler geliştiriyorum.",
  aboutTitle: "Kısa Hikâyem",
  aboutText:
    "Selam, ben Bayram Ali. OSTİM Teknik Üniversitesi'nde Yazılım Mühendisliği 2. sınıf öğrencisiyim. Modern yazılım mimarisine odaklanıyor; backend, frontend ve oyun geliştirme alanlarında edindiğim pratik deneyimle hem sağlam hem de akıcı ürünler üretmeyi seviyorum.",
  emailAddress: "bayramalid329@gmail.com",
  vibeTraits: [
    {
      id: "mimari",
      label: "Yazılım & Mimari",
      note: "Python/Django backend yapıları ve temiz frontend arayüzleriyle ölçeklenebilir uygulamalar geliştiriyorum.",
    },
    {
      id: "oyun-dev",
      label: "Oyun Geliştirme",
      note: "Etkileşimli sistemler, oyun mekanikleri ve ekran başında yüksek tempolu rekabet.",
    },
    {
      id: "f1",
      label: "Formula 1",
      note: "Hız, strateji ve milisaniyelik kusursuzluk. Tek bir GOAT var: #1 Max Verstappen.",
    },
    {
      id: "topluluk",
      label: "Topluluk & HSD",
      note: "Huawei Student Developers proje takımı, teknik atölyeler ve hackathon projeleriyle birlikte üretmek.",
    },
  ] as VibeTrait[],
  experiences: [
    {
      id: "robotum",
      role: "Yazılım & Eğitim Stajyeri",
      organization: "Robotum Bilişim",
      period: "Haziran 2026",
      tag: "Staj",
      summary:
        "Temel algoritma yapıları, programlama mantığı ve robotik yazılım üzerine staj ve eğitim programını tamamladı; yeni başlayanlara uygulamalı kodlama atölyeleri ve algoritma eğitimleri verdi.",
    },
    {
      id: "hsd-team",
      role: "Proje Takımı Üyesi",
      organization: "Huawei Student Developers (HSD)",
      period: "Güncel",
      tag: "Topluluk",
      summary:
        "Teknik atölyelere katılıyor, yazılım ve teknoloji projelerinde aktif ekip çalışması yürütüyor ve uygulamalı geliştirici etkinliklerine katkı sağlıyor.",
    },
    {
      id: "hsd-hackathon",
      role: "Organizasyon & Katılımcı",
      organization: "HSD OSTİM Hackathon",
      period: "Aralık 2024",
      tag: "Hackathon",
      summary:
        "HSD topluluğu bünyesinde teknoloji etkinlikleri ve atölyeler düzenleyerek hackathon süreçlerinde ve devam eden projelerde aktif rol aldı.",
    },
  ] as ExperienceItem[],
  skills: {
    primary: ["Python", "Django", "HTML", "CSS"],
    domains: ["Backend", "Frontend", "Oyun Geliştirme", "Algoritmalar", "Robotik Yazılım"],
    languages: [
      { name: "Türkçe", level: "Ana Dil" },
      { name: "İngilizce", level: "Teknik & İletişim" },
    ],
  },
  goat: {
    name: "Max Verstappen",
    number: "01",
    subtitle: "Hız, istikrar ve saf yarış zekâsı.",
    drsQuote: "Simply lovely. Tam gaz devam.",
    idleSpeed: 312,
    drsSpeed: 341,
  },
  socials: [
    {
      id: "github",
      platform: "GitHub",
      username: "@BayramAliDeveci",
      url: "https://github.com/BayramAliDeveci",
      description: "Kodlar, depolar ve projeler",
    },
    {
      id: "linkedin",
      platform: "LinkedIn",
      username: "Bayram Ali Deveci",
      url: "https://www.linkedin.com/in/bayram-ali-deveci-0a6b14386/",
      description: "Yazılım yolculuğu & profesyonel ağ",
    },
    {
      id: "instagram",
      platform: "Instagram",
      username: "@ball_iw",
      url: "https://www.instagram.com/ball_iw/?hl=tr",
      description: "Günlük anlar & güncellemeler",
    },
    {
      id: "twitch",
      platform: "Twitch",
      username: "bayyamm",
      url: "https://www.twitch.tv/bayyamm",
      description: "Oyun, yayın ve sohbet",
    },
  ] as SocialAccount[],
  footerText:
    "© 2026 Bayram Ali Deveci — Kod, oyun ve hız tutkusuyla tasarlandı.",
} as const;
