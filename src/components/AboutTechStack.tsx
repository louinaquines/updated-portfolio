"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./AboutTechStack.module.css";

const categories = [
  "Frontend & design",
  "Backend & APIs",
  "Databases & platforms",
  "Testing",
  "Tools & deployment",
  "Design & methods",
] as const;

type Skill = {
  name: string;
  category: (typeof categories)[number];
  icon?: string;
  lightBackground?: boolean;
  aspectRatio?: number;
};

// Brand assets from Devicon v2.17.0 and the portfolio's existing Vercel logo.
const firstRow: Skill[] = [
  { name: "React", category: "Frontend & design", icon: "/images/tech-stack/react-original.svg" },
  { name: "Next.js", category: "Frontend & design", icon: "/images/tech-stack/nextjs-original.svg", lightBackground: true },
  { name: "TypeScript", category: "Frontend & design", icon: "/images/tech-stack/typescript-original.svg" },
  { name: "Node.js", category: "Backend & APIs", icon: "/images/tech-stack/nodejs-original.svg" },
  { name: "PostgreSQL", category: "Databases & platforms", icon: "/images/tech-stack/postgresql-original.svg" },
  { name: "Vercel", category: "Tools & deployment", icon: "/vercel.svg", aspectRatio: 1.155 },
  { name: "Tailwind CSS", category: "Frontend & design", icon: "/images/tech-stack/tailwindcss-original.svg" },
  { name: "JavaScript (ES6+)", category: "Frontend & design", icon: "/images/tech-stack/javascript-original.svg" },
  { name: "HTML5", category: "Frontend & design", icon: "/images/tech-stack/html5-original.svg" },
  { name: "CSS3", category: "Frontend & design", icon: "/images/tech-stack/css3-original.svg" },
  { name: "Figma", category: "Frontend & design", icon: "/images/tech-stack/figma-original.svg" },
  { name: "PHP", category: "Backend & APIs", icon: "/images/tech-stack/php-original.svg" },
  { name: "Laravel", category: "Backend & APIs", icon: "/images/tech-stack/laravel-original.svg" },
  { name: "Python", category: "Backend & APIs", icon: "/images/tech-stack/python-original.svg" },
  { name: "Django", category: "Backend & APIs", icon: "/images/tech-stack/django-original.svg", lightBackground: true },
];

const secondRow: Skill[] = [
  { name: "Java", category: "Backend & APIs", icon: "/images/tech-stack/java-original.svg" },
  { name: "Spring Boot", category: "Backend & APIs", icon: "/images/tech-stack/spring-original.svg" },
  { name: "RESTful APIs", category: "Backend & APIs" },
  { name: "MySQL", category: "Databases & platforms", icon: "/images/tech-stack/mysql-original.svg" },
  { name: "Microsoft SQL Server", category: "Databases & platforms", icon: "/images/tech-stack/microsoftsqlserver-original.svg" },
  { name: "Firebase", category: "Databases & platforms", icon: "/images/tech-stack/firebase-original.svg" },
  { name: "Supabase", category: "Databases & platforms", icon: "/images/tech-stack/supabase-original.svg" },
  { name: "Selenium WebDriver", category: "Testing", icon: "/images/tech-stack/selenium-original.svg" },
  { name: "Test case design", category: "Testing" },
  { name: "Git", category: "Tools & deployment", icon: "/images/tech-stack/git-original.svg" },
  { name: "GitHub", category: "Tools & deployment", icon: "/images/tech-stack/github-original.svg", lightBackground: true },
  { name: "Docker", category: "Tools & deployment", icon: "/images/tech-stack/docker-original.svg" },
  { name: "Relational data modeling (ERDs)", category: "Design & methods" },
  { name: "Systems analysis and design", category: "Design & methods" },
  { name: "Agile/Scrum", category: "Design & methods" },
];

const allSkills = [...firstRow, ...secondRow];

export default function AboutTechStack() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className={`${styles.stack} mt-8 lg:absolute lg:inset-x-0 lg:top-full lg:mt-12`}>
      <div className="mb-2 flex min-h-6 items-center justify-between gap-3 lg:mb-1 lg:h-4 lg:min-h-0">
        <h3 id="about-tech-stack-title" className="text-xs font-semibold uppercase leading-4 tracking-[0.12em] text-white/60">
          Skills &amp; technologies
        </h3>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialogRef.current?.showModal()}
          className="shrink-0 rounded-sm text-xs leading-4 whitespace-nowrap text-white/80 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          View all<span className="sr-only"> skills and technologies</span>
        </button>
      </div>

      <div className="grid min-w-0 gap-2" role="region" aria-labelledby="about-tech-stack-title">
        <SkillRow skills={firstRow} direction="right" label="Frontend and backend tools" />
        <SkillRow skills={secondRow} direction="left" label="Backend, data, and development skills" />
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="all-skills-title"
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-[#141414] text-[#f4f1eb] shadow-2xl backdrop:bg-black/75"
      >
        <div className="sticky top-0 flex items-center justify-between gap-3 border-b border-white/15 bg-[#141414] px-4 py-3 sm:px-6">
          <h2 id="all-skills-title" className="text-lg leading-tight font-semibold sm:text-xl">Skills &amp; technologies</h2>
          <form method="dialog">
            <button type="submit" className="min-h-11 rounded-lg border border-white/20 px-3 text-sm font-medium hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2">
              Close
            </button>
          </form>
        </div>
        <div className="space-y-5 p-4 sm:space-y-6 sm:p-6">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="mb-2 text-xs leading-5 font-semibold tracking-[0.08em] text-white/75 uppercase">
                {category}
              </h3>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {allSkills.filter((skill) => skill.category === category).map((skill) => (
                  <li key={skill.name} className="flex min-h-11 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.035] px-2.5 py-2 text-xs leading-snug sm:text-sm">
                    <SkillIcon skill={skill} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </dialog>
    </div>
  );
}

function SkillRow({ skills, direction, label }: {
  skills: Skill[];
  direction: "left" | "right";
  label: string;
}) {
  return (
    <div className={styles.viewport} role="group" aria-label={label} tabIndex={0}>
      <div className={styles.track} data-direction={direction}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className={styles.group}>
            {skills.map((skill) => (
              <li key={skill.name} className="flex h-8 shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-[#171717] px-2.5 text-xs leading-none whitespace-nowrap text-white/85">
                <SkillIcon skill={skill} />
                {skill.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function SkillIcon({ skill }: { skill: Skill }) {
  if (!skill.icon) return null;

  return (
    <Image
      src={skill.icon}
      alt=""
      loading="eager"
      width={18}
      height={Math.round(18 / (skill.aspectRatio ?? 1))}
      className={`h-auto w-[18px] shrink-0 ${skill.lightBackground ? "rounded-sm bg-white" : ""}`}
    />
  );
}
