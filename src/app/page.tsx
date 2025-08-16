'use client';

import React from "react";
import { motion } from "framer-motion";

// ------------------------------------------------------
// WT Personal Homepage (single-file React component)
// - Minimal, calm aesthetic (soft grays, airy spacing)
// - TailwindCSS for styling (no external UI kit needed)
// - Edit the PROFILE, LINKS, PROJECTS, and WRITING arrays
// ------------------------------------------------------

const PROFILE = {
  name: "Wataru",
  title: "",
  tagline:
    "",
  location: "Tokyo, Japan",
  email: "bannokey18@gmail.com", // ← ここをあなたのメールに
  avatar:
    "9E6BB3F4-521B-4533-8E79-AF341F3463B2_1_102_o.jpeg", // 任意の画像URL
};

const LINKS: { label: string; href: string }[] = [
  { label: "X (Twitter)", href: "https://x.com/" },
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "GitHub", href: "https://github.com/" },
  { label: "Note/Blog", href: "https://note.com/" },
  { label: "Resume (PDF)", href: "/resume.pdf" }, // /public に置けば配信されます
];

const PROJECTS = [
  {
    title: "業務自動化フロー（Slack → Sheets → GitHub）",
    year: "2025",
    summary:
      "Slackのワークフローを起点に、スプレッドシート記録→GitHub Issue自動作成→Slack通知までを連携。チームのエラー管理を効率化。",
    tags: ["GAS", "GitHub", "Slack", "Workflow"],
    link: "#",
  },
  {
    title: "ヘルスケア若年層プログラム：データ分析・訴求設計",
    year: "2025",
    summary:
      "プレゼンティズム損失額を用いて費用対効果を試算。若年層に響くコンテンツを設計し、提案資料を高速化。",
    tags: ["Healthcare", "Analytics", "Sales"],
    link: "#",
  },
  {
    title: "Photo × Poetry ミニZINE『Half a Spoon of Quiet』",
    year: "2025",
    summary:
      "日常の“気配”と“温度”をすくい取る短詩集。写真と言葉で静かな余白を編む試み。",
    tags: ["Poetry", "Photography", "Zine"],
    link: "#",
  },
];

const WRITING = [
  {
    title: "“言葉になる前”の感情を扱う",
    date: "2025-07-11",
    summary:
      "曖昧さや余韻の中にある確かなものを、詩とビジネスの双方でどう扱うかの試行。",
    link: "#",
  },
  {
    title: "営業×AI：準備の質を上げる小さな自動化",
    date: "2025-05-19",
    summary:
      "商談前の情報整理・反論対応の雛形化など、現場で効く1%改善の積み上げ。",
    link: "#",
  },
];

const skills = [
  { group: "Business", items: ["Sales", "PM", "BizDev", "Presentation"] },
  { group: "Automation", items: ["Google Apps Script", "Zapier/Make", "Slack API"] },
  { group: "Data/AI", items: ["Python (Pandas)", "LLM活用", "Analytics"] },
  { group: "Creative", items: ["Poetry", "Photography", "Writing"] },
];

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-800 mb-6">
    {children}
  </h2>
);

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <div className={`rounded-2xl bg-white/70 shadow-sm ring-1 ring-gray-100 p-5 ${className || ""}`}>
    {children}
  </div>
);

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    className="text-gray-700 hover:text-gray-900 transition underline-offset-4 hover:underline"
    target={href.startsWith("http") ? "_blank" : undefined}
    rel={href.startsWith("http") ? "noreferrer" : undefined}
  >
    {children}
  </a>
);

const Hero: React.FC = () => (
  <section className="relative overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-[140px,1fr] gap-6 items-center"
    >
      <img
        src={PROFILE.avatar}
        alt={PROFILE.name}
        className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover shadow"
      />
      <div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
          {PROFILE.name}
        </h1>
        <p className="mt-2 text-gray-700">{PROFILE.title} ・ {PROFILE.location}</p>
        <p className="mt-4 text-gray-600 leading-relaxed max-w-2xl">{PROFILE.tagline}</p>
        <div className="mt-5 flex flex-wrap gap-4">
          <a
            href={PROFILE.email}
            className="inline-flex items-center px-4 py-2 rounded-xl bg-gray-900 text-white hover:bg-gray-800 transition shadow"
          >
            Contact
          </a>
          <div className="flex gap-4 items-center text-sm">
            {LINKS.map((l) => (
              <NavLink key={l.href} href={l.href}>
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  </section>
);

const Projects: React.FC = () => (
  <section>
    <SectionTitle>Projects</SectionTitle>
    <div className="grid md:grid-cols-2 gap-5">
      {PROJECTS.map((p) => (
        <Card key={p.title}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-1 text-sm text-gray-500">{p.year}</p>
            </div>
            <a href={p.link} className="text-sm text-gray-600 hover:text-gray-900 underline underline-offset-4">View</a>
          </div>
          <p className="mt-3 text-gray-700 leading-relaxed">{p.summary}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {p.tags.map((t: string) => (
              <span key={t} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 ring-1 ring-gray-200">{t}</span>
            ))}
          </div>
        </Card>
      ))}
    </div>
  </section>
);

const Skills: React.FC = () => (
  <section>
    <SectionTitle>Skills</SectionTitle>
    <div className="grid md:grid-cols-2 gap-5">
      {skills.map((s) => (
        <Card key={s.group}>
          <h3 className="text-base font-semibold text-gray-900">{s.group}</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {s.items.map((i) => (
              <span key={i} className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700 ring-1 ring-gray-200">{i}</span>
            ))}
          </div>
        </Card>
      ))}
    </div>
  </section>
);

const Writing: React.FC = () => (
  <section>
    <SectionTitle>Writing</SectionTitle>
    <div className="grid md:grid-cols-2 gap-5">
      {WRITING.map((w) => (
        <Card key={w.title}>
          <h3 className="text-lg font-semibold text-gray-900">{w.title}</h3>
          <p className="mt-1 text-sm text-gray-500">{w.date}</p>
          <p className="mt-3 text-gray-700 leading-relaxed">{w.summary}</p>
          <div className="mt-3">
            <a href={w.link} className="text-sm text-gray-700 hover:text-gray-900 underline underline-offset-4">Read</a>
          </div>
        </Card>
      ))}
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="text-center text-sm text-gray-500 mt-16">
    <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
  </footer>
);

export default function WT_PersonalHomepage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      <div className="mx-auto max-w-5xl px-5 md:px-8 py-10 md:py-16">
        {/* Top nav (simple) */}
        <nav className="flex items-center justify-between mb-10">
          <a href="#" className="text-base font-medium text-gray-700 hover:text-gray-900">WT</a>
          <div className="hidden md:flex gap-6 text-sm">
            <a href="#projects" className="hover:underline underline-offset-4">Projects</a>
            <a href="#skills" className="hover:underline underline-offset-4">Skills</a>
            <a href="#writing" className="hover:underline underline-offset-4">Writing</a>
            <a href={PROFILE.email} className="hover:underline underline-offset-4">Contact</a>
          </div>
        </nav>

        <div className="space-y-16 md:space-y-24">
          <Hero />

          <section id="projects">
            <Projects />
          </section>

          <section id="skills">
            <Skills />
          </section>

          <section id="writing">
            <Writing />
          </section>

          <Footer />
        </div>
      </div>
    </main>
  );
}
