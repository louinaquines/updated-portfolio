"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import StaggeredMenu from "@/components/StaggeredMenu";
import ShinyText from "@/components/ShinyText";
import ProjectPreview from "@/components/ProjectPreview";
import { nihongojinProject, soleArchiveProject, syncProject } from "@/components/featuredProjects";
import "./HeroEntrance.css";
import "./HeroDesktop.css";
import "./HeroTouch.css";

const portraitOptions = {
  alt: "Loui Naquines - Full-Stack Developer",
  width: 1536,
  height: 1650,
  quality: 100,
  sizes: "(max-width: 1023px) 100vw, 50vw",
} as const;

const { props: desktopPortrait } = getImageProps({
  ...portraitOptions,
  src: "/images/hero-person-cutout-refined.png",
  width: 1359,
  height: 1144,
});
const { props: portrait } = getImageProps({
  ...portraitOptions,
  src: "/images/hero-person-cutout-refined.png",
  width: 1359,
  height: 1144,
  sizes: "(max-width: 640px) 100vw, 480px",
  loading: "eager",
  fetchPriority: "high",
});

const selectedWork = [syncProject, soleArchiveProject, nihongojinProject];
const heroTabs = [
  { id: "profile", label: "Profile" },
  { id: "work", label: "Selected work" },
] as const;
const socialLinks = [
  ["Email", "mailto:louinaquines@gmail.com", "email"],
  ["Facebook", "https://www.facebook.com/loui.naquines", "facebook"],
  ["Instagram", "https://www.instagram.com/_whitechocolateee", "instagram"],
] as const;

export default function Hero() {
  const [currentSection, setCurrentSection] = useState("");
  const [portraitInColor, setPortraitInColor] = useState(false);
  const [activeTab, setActiveTab] = useState<(typeof heroTabs)[number]["id"]>("profile");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [preview, setPreview] = useState<(typeof selectedWork)[number] | null>(null);
  const closePreview = useCallback(() => setPreview(null), []);

  const scrollToAbout = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#about");
  };

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem) and (hover: hover) and (pointer: fine)");
    const sections = ["about", "projects", "contact"].map(id => document.getElementById(id));
    const updateSection = () => {
      if (!desktop.matches) return;
      const current = sections.find(section => {
        const bounds = section?.getBoundingClientRect();
        const boundary = window.innerHeight / 3;
        return bounds && bounds.top <= boundary && bounds.bottom > boundary;
      });
      setCurrentSection(current?.id ?? "");
    };
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  const desktopSocialLinks = socialLinks.map(([label, href, icon]) => (
    <Link
      key={`desktop-${label}`}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      title={label}
      className="flex h-[60px] w-20 items-center justify-center rounded-full border border-black/15 bg-white/90 text-zinc-700 shadow-sm backdrop-blur-sm transition-colors hover:border-black hover:bg-white hover:text-black min-[1440px]:h-12 min-[1440px]:w-16"
    >
      {icon === "email" && (
        <svg aria-hidden="true" className="size-5 min-[1440px]:size-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      )}
      {icon === "facebook" && (
        <svg aria-hidden="true" className="size-5 min-[1440px]:size-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14 8h3V4h-3c-3.31 0-5 1.69-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9c0-.67.33-1 1-1Z" />
        </svg>
      )}
      {icon === "instagram" && (
        <svg aria-hidden="true" className="size-5 min-[1440px]:size-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )}
    </Link>
  ));

  return (
    <>
    <div className="portfolio-hero relative min-h-screen w-full overflow-hidden bg-[#f6f6f7] text-[#1a1a1a] flex flex-col justify-between selection:bg-black selection:text-white">
      <div className="hero-touch-header h-[88px] lg:hidden">
        <StaggeredMenu
          logoUrl="/images/lj-logo-transparent.png"
          items={[
            { label: "About", ariaLabel: "Go to about section", link: "#about" },
            { label: "Projects", ariaLabel: "Go to projects section", link: "#projects" },
            { label: "Contact", ariaLabel: "Go to contact section", link: "#contact" },
            { label: "View Resume", ariaLabel: "Open resume", link: "/images/NAQUINES%2C%20LOUI%20-%20RESUME.pdf" },
          ]}
          socialItems={[
            { label: "Email", link: "mailto:louinaquines@gmail.com" },
            { label: "Facebook", link: "https://www.facebook.com/loui.naquines" },
            { label: "Instagram", link: "https://www.instagram.com/_whitechocolateee" },
          ]}
          displaySocials
        />
      </div>
      {/* Top Navbar */}
      <header className="hero-header relative z-50 hidden w-full bg-[#f6f6f7]/90 py-7 backdrop-blur-md lg:sticky lg:top-0 lg:block">
        <Link href="/" aria-label="Loui Naquines home" className="hero-home absolute left-8 top-[calc(50%+4px)] hidden -translate-y-1/2 items-center gap-2 group sm:left-16 sm:top-1/2 lg:flex">
          <Image
            src="/images/lj-logo-transparent.png"
            alt="LJ logo"
            width={64}
            height={48}
            className="h-12 w-16 object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        <nav aria-label="Main navigation" className="mx-auto hidden w-full max-w-7xl items-center justify-end gap-9 px-6 text-sm font-medium tracking-wide text-zinc-600 sm:px-12 lg:flex">
          <Link href="#about" aria-current={currentSection === "about" ? "location" : undefined} onClick={scrollToAbout} className="transition-colors hover:text-black">
            About
          </Link>
          <Link href="#projects" aria-current={currentSection === "projects" ? "location" : undefined} className="transition-colors hover:text-black">
            Projects
          </Link>
          <Link href="#contact" aria-current={currentSection === "contact" ? "location" : undefined} className="transition-colors hover:text-black">
            Contact
          </Link>
          <Link
            href="/images/NAQUINES%2C%20LOUI%20-%20RESUME.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-black transition-colors hover:bg-black hover:text-white"
          >
            <span className="hero-standard-copy">View resume</span>
            <span className="hero-editorial-copy hidden">View résumé <span aria-hidden="true">↗</span></span>
          </Link>
        </nav>
      </header>

      {/* Main Content Body */}
      <main className="hero-split relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col lg:flex-row items-center justify-between">
        {/* Left Column Content */}
        <div className="hero-copy w-full lg:w-1/2 flex flex-col justify-center pt-6 pb-8 z-20">
          {/* Giant Editorial Heading & Subtitle */}
          <div className="hero-heading mb-10">
            <p className="hero-role mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Full-Stack Developer
            </p>
            <h1 className="mb-4 text-7xl font-semibold leading-none tracking-tighter text-black sm:text-8xl md:text-8xl">
              <ShinyText
                text="Loui Naquines"
                speed={1}
                delay={2}
                color="#111111"
                shineColor="var(--hero-name-shine, #ffffff)"
                spread={120}
                className="block"
              />
            </h1>
            <p className="text-sm sm:text-base font-normal text-zinc-700 flex items-center gap-2">
              <span aria-hidden="true" className="hero-subtitle-rule w-6 h-[1.5px] bg-zinc-700 inline-block"></span>
              <span className="hero-standard-copy">Building for the web and beyond</span>
              <span className="hero-editorial-copy hidden">Full-stack developer based in Cebu</span>
            </p>
          </div>

          <div className="hero-intro contents">
          {/* Compact introduction and primary action */}
          <div className="hero-intro-card max-w-lg border-y border-black/15 py-5">
            <h2 className="text-lg font-semibold tracking-tight text-black sm:text-xl">
              <span className="hero-standard-copy">Full-stack developer based in Cebu</span>
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-zinc-600 sm:text-base">
              <span className="hero-standard-copy">I design and engineer full-stack web applications, seamless user interfaces, and reliable digital experiences from concept to deployment.</span>
            </p>
            <div className="hero-actions mt-5 flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="inline-flex items-center gap-4 rounded-full bg-black px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition-transform hover:-translate-y-0.5"
              >
                <span className="hero-standard-copy">Let&apos;s collaborate</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="#about"
                className="inline-flex items-center gap-4 rounded-full border border-black/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-black transition-colors hover:bg-black hover:text-white"
              >
                <span className="hero-standard-copy">View about</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Location and capabilities */}
          <div className="hero-inline-stats mt-3 flex w-full max-w-lg items-center justify-between gap-5 pt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-500 sm:text-xs">
            <span className="shrink-0">Cebu, Philippines</span>
            <span className="text-right">Web · Mobile · Frontend/Backend</span>
          </div>
          </div>
        </div>

        {/* Right Column Portrait */}
        <div className="hero-portrait-column relative w-full lg:w-1/2">
          <div className="hero-portrait-frame flex h-[60vh] max-h-[780px] w-full items-end justify-center relative z-10 sm:h-[70vh] lg:h-[82vh] lg:justify-end">
            <div className="relative flex h-full w-full items-end justify-center lg:justify-end">
              <picture className="contents">
                <source media="(min-width: 64rem) and (hover: hover) and (pointer: fine)" srcSet={desktopPortrait.srcSet} sizes={desktopPortrait.sizes} width={desktopPortrait.width} height={desktopPortrait.height} />
                <img
                  {...portrait}
                  alt={portraitOptions.alt}
                  className="hero-portrait-image h-auto w-auto max-h-full max-w-full select-none object-contain object-bottom drop-shadow-xl grayscale-[0.86] brightness-[1.08] contrast-[0.95] transition-[filter,transform] duration-500 ease-out hover:grayscale-0 hover:brightness-100 hover:contrast-100 motion-reduce:transition-none xl:-translate-x-[15px] xl:translate-y-10 xl:scale-[1.12] xl:origin-bottom min-[1440px]:h-[591px] min-[1440px]:max-h-none min-[1440px]:max-w-none min-[1440px]:!translate-x-[63px] min-[1440px]:!translate-y-[calc(147px_-_24vh)] min-[1440px]:!scale-x-100 min-[1440px]:!scale-y-100 min-[1440px]:!origin-bottom"
                />
              </picture>
              <button
                type="button"
                className="hero-portrait-toggle absolute inset-0 hidden"
                aria-label="Show portrait in color"
                aria-pressed={portraitInColor}
                onClick={() => setPortraitInColor(color => !color)}
              />
            </div>
          </div>

          {/* Social/contact links stay attached to the portrait on small screens. */}
          <aside aria-label="Social links" className="hero-touch-socials relative z-30 hidden w-full flex-wrap items-center justify-center gap-3">
            <p className="hero-availability">Available for work</p>
            {[
              ["Email", "mailto:louinaquines@gmail.com", "email"],
              ["Facebook", "https://www.facebook.com/loui.naquines", "facebook"],
              ["Instagram", "https://www.instagram.com/_whitechocolateee", "instagram"],
            ].map(([label, href, icon]) => (
              <Link
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                title={label}
                className="flex size-11 items-center justify-center rounded-full border border-black/15 bg-white/80 text-zinc-700 backdrop-blur-sm transition-colors hover:border-black hover:bg-white hover:text-black"
              >
                <span className="sr-only">{label}</span>
                {icon === "email" && (
                  <svg aria-hidden="true" className="size-4 lg:size-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                )}
                {icon === "facebook" && (
                  <svg aria-hidden="true" className="size-4 lg:size-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 8h3V4h-3c-3.31 0-5 1.69-5 5v3H6v4h3v4h4v-4h3l1-4h-4V9c0-.67.33-1 1-1Z" />
                  </svg>
                )}
                {icon === "instagram" && (
                  <svg aria-hidden="true" className="size-4 lg:size-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                )}
              </Link>
            ))}
          </aside>

          <aside className="hero-original-socials absolute left-full top-[82%] z-30 hidden ml-24 w-20 -translate-x-[25px] -translate-y-1/2 grid-cols-1 gap-2 lg:grid min-[1440px]:w-16">
            {desktopSocialLinks}
          </aside>
        </div>
        <div className="hero-side-panel hero-selected-work hidden">
          <div className="hero-tabs" role="tablist" aria-label="Portfolio introduction">
            {heroTabs.map(({ id, label }, index) => (
              <button
                key={id}
                ref={(node) => { tabRefs.current[index] = node; }}
                type="button"
                role="tab"
                id={`hero-tab-${id}`}
                aria-controls={`hero-panel-${id}`}
                aria-selected={activeTab === id}
                tabIndex={activeTab === id ? 0 : -1}
                onClick={() => setActiveTab(id)}
                onKeyDown={(event) => {
                  const { key } = event;
                  if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "Home" && key !== "End") return;
                  event.preventDefault();
                  const next = key === "Home" ? 0 : key === "End" ? heroTabs.length - 1 : 1 - index;
                  setActiveTab(heroTabs[next].id);
                  tabRefs.current[next]?.focus();
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="hero-tab-panels">
            <div className="hero-profile-panel" role="tabpanel" id="hero-panel-profile" aria-labelledby="hero-tab-profile" inert={activeTab !== "profile"}>
              <h2>From interface to infrastructure</h2>
              <p>I build web applications end to end, from the interfaces people use to the APIs and databases that support them.</p>
              <div className="hero-profile-actions">
                <Link href="#contact">Work with me <span aria-hidden="true">↗</span></Link>
                <Link href="#about">About me <span aria-hidden="true">↓</span></Link>
              </div>
            </div>
            <div className="hero-link-list" role="tabpanel" id="hero-panel-work" aria-labelledby="hero-tab-work" inert={activeTab !== "work"}>
              {selectedWork.map((project) => (
                <button key={project.href} type="button" aria-haspopup="dialog" onClick={() => setPreview(project)}>
                  <span>{project.title}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
              <Link href="#projects">
                <span>View all projects</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
        <nav className="hero-side-panel hero-contact-links hero-link-list hidden" aria-labelledby="hero-contact-heading">
          <p className="hero-availability">Available for work</p>
          <h2 id="hero-contact-heading">Get in touch</h2>
          {socialLinks.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              target={label === "Email" ? undefined : "_blank"}
              rel={label === "Email" ? undefined : "noreferrer"}
            >
              <span>{label === "Email" ? "Email me" : label}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </main>

      {/* Footer / Year Tag */}
      <footer className="hero-footer w-full px-6 sm:px-12 py-6 flex items-center justify-between text-xs font-medium text-zinc-500 z-20">
        <div className="hero-year">2026</div>
        <div className="hero-footer-stats hidden">
          <span>Cebu, Philippines</span>
          <span>Web · Mobile · Frontend/Backend</span>
        </div>
      </footer>
    </div>
    {preview && <ProjectPreview project={preview} onClose={closePreview} />}
    </>
  );
}
