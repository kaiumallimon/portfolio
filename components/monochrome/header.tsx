"use client";

import Link from "next/link";
import { AnimatedButton } from "./animated-button";
import GradualBlur from "@/components/shared/gradual-blur";
import StaggeredMenu from "@/components/StaggeredMenu";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RiArrowRightUpLine } from "@remixicon/react";
import { motion } from "framer-motion";

interface HeaderProps {
  onOpenCommand?: () => void;
  starsCount?: number;
  coverRef?: React.RefObject<HTMLDivElement | null>;
  hideFab?: boolean;
}

const NAV_ITEMS = [
  { label: "GitHub", href: "#github", id: "github" },
  { label: "About", href: "#about", id: "about" },
  { label: "Expertise", href: "#stack", id: "stack" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Leadership", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Capstone", href: "#thesis", id: "thesis" },
  { label: "Recognition", href: "#recognition", id: "recognition" },
  { label: "Contact", href: "/contact", id: "contact" },
];

export function MonochromeHeader({ hideFab = false }: HeaderProps = {}) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isContactPage = Boolean(
    hideFab || pathname === "/contact" || pathname?.startsWith("/contact")
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFabVisible, setIsFabVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [isLightBg, setIsLightBg] = useState(false);

  // FAB: visible at top and while scrolling up, hidden while scrolling down.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 80) setIsFabVisible(true);
      else if (y > lastY + 4) setIsFabVisible(false);
      else if (y < lastY - 4) setIsFabVisible(true);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Adaptive header ink: sample the background under the header and
  // flip foreground to dark on light sections, light on dark ones.
  useEffect(() => {
    let frame = 0;
    const luminanceOf = (el: Element | null): number | null => {
      let node: Element | null = el;
      while (node && node !== document.documentElement) {
        const bg = getComputedStyle(node).backgroundColor;
        const match = bg.match(/rgba?\(([^)]+)\)/);
        if (match) {
          const parts = match[1].split(",").map((v) => parseFloat(v));
          const alpha = parts.length > 3 ? parts[3] : 1;
          if (alpha > 0.6) {
            const [r, g, b] = parts;
            return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
          }
        }
        node = node.parentElement;
      }
      return null;
    };
    const sample = () => {
      frame = 0;
      const y = 40;
      const xs = [0.08, 0.3, 0.5, 0.7, 0.92].map((f) => window.innerWidth * f);
      let light = 0;
      let total = 0;
      for (const x of xs) {
        const stack = document.elementsFromPoint(x, y);
        const target = stack.find(
          (el) => !el.closest("header") && el.tagName !== "CANVAS"
        );
        const lum = luminanceOf(target ?? null);
        if (lum !== null) {
          total += 1;
          if (lum > 0.6) light += 1;
        }
      }
      if (total > 0) setIsLightBg(light > total / 2);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sample);
    };
    sample();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Smooth scroll to target section with sticky header offset (using Lenis when active)
  const handleSectionScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    if (isHomePage) {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 52;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "auto" });

        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  // Mobile navigation handler: closes sheet and smoothly scrolls to section

  // Prevent background page scrolling and pause Lenis while mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMobileMenuOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [mobileMenuOpen]);

  // Smooth scroll back to top when clicking KAL logo on homepage
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHomePage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "auto" });
      window.history.pushState(null, "", "/");
    }
  };

  // If navigating to homepage with hash from another page, smooth scroll on arrival
  useEffect(() => {
    if (isHomePage && typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          const headerOffset = 52;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "auto",
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isHomePage]);

  useEffect(() => {
    let target = Math.min(window.scrollY / 160, 1);
    let current = target;
    let frame = 0;
    let running = false;

    const tick = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.001) {
        current = target;
        setScrollProgress(current);
        running = false;
        return;
      }
      setScrollProgress(current);
      frame = requestAnimationFrame(tick);
    };

    const update = () => {
      target = Math.min(Math.max(window.scrollY / 160, 0), 1);
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      let current = "";
      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom > 0) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-hide mobile floating action bar (FAB) on scroll down, show on reverse scroll up or when scroll is at top
  useEffect(() => {
    let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;

    const handleScroll = () => {
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;

      // When scroll position is 0 (or close to top <= 10px), always show FAB
      if (currentScrollY <= 10) {
        setIsFabVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY;
      // Add a small jitter threshold (6px) to ignore micro-scrolls and mobile bounce
      if (Math.abs(diff) < 6) return;

      if (diff > 0) {
        // Scrolling down -> hide automatically
        setIsFabVisible(false);
      } else {
        // Reverse scrolling up -> show back
        setIsFabVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {!isHomePage && <div aria-hidden="true" className="h-24" />}
      <GradualBlur
        position="top"
        height="5.5rem"
        layers={12}
        maxBlur={32}
        opacity={Math.min(scrollProgress * 1.6, 1)}
        tint="from-transparent via-transparent to-transparent"
      />
      <motion.header initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none fixed inset-x-0 top-4 z-50 mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        {/* Left pod: KAL identity */}
        <div className="pointer-events-auto flex items-center gap-3 py-1.5">
          <Link
            href="/"
            onClick={handleLogoClick}
            prefetch={false}
            aria-label="Home"
            className="group flex cursor-pointer select-none items-center"
          >
            <span className={`font-tiny5 text-2xl leading-none tracking-[0.08em] transition-colors duration-300 group-hover:text-[#f97316] ${
                isLightBg ? "text-zinc-950" : "text-white"
              }`}>
              KAL<span className="text-[#f97316]">.</span>
            </span>
          </Link>
        </div>

        {/* Center pod: nav pill with sliding active indicator */}
        <nav className="pointer-events-auto absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full p-1.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id || (isContactPage && item.id === "contact");
            return (
              <a
                key={item.id}
                href={item.id === "contact" ? "/contact" : isHomePage ? item.href : `/${item.href}`}
                onClick={(e) => handleSectionScroll(e, item.id)}
                className={`relative block cursor-pointer select-none rounded-full px-3.5 py-1.5 text-xs transition-colors duration-300 ${
                  active
                    ? isLightBg
                      ? "font-semibold text-zinc-950"
                      : "font-semibold text-white"
                    : isLightBg
                      ? "font-medium text-zinc-950/55 hover:text-zinc-950"
                      : "font-medium text-white/55 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className={`absolute inset-0 overflow-hidden rounded-full border border-[#f97316]/40 shadow-md shadow-[#f97316]/20 backdrop-blur-xl transition-colors duration-300 ${
                      isLightBg ? "bg-white/85" : "bg-zinc-900/85"
                    }`}
                  >
                    <span className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    <span className="pointer-events-none absolute inset-x-2 -bottom-px h-[1.5px] bg-gradient-to-r from-transparent via-[#f97316] to-transparent shadow-[0_0_8px_#f97316]" />
                  </motion.span>
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right pod: CTA */}
        <div className="pointer-events-auto hidden items-center sm:flex">
            <AnimatedButton
              href="/contact"
              prefetch={false}
              icon={RiArrowRightUpLine}
              availability
              className={`gap-2.5 py-1 pl-5 pr-1.5 text-xs [&>span:first-child]:right-1.5 [&>span:first-child]:size-7 [&>span:last-child]:size-7 ${
                isLightBg ? "bg-zinc-950 text-white [&>span:last-child]:bg-white [&>span:last-child]:text-zinc-950" : ""
              }`}
            >
              Let&apos;s talk
            </AnimatedButton>
        </div>
      </motion.header>
      <div className="pointer-events-none fixed inset-0 z-[65] sm:hidden">
        <StaggeredMenu
          position="right"
          colors={["#431407", "#9a3412", "#f97316"]}
          items={NAV_ITEMS.map((item) => ({
            label: item.label,
            ariaLabel: `Go to ${item.label}`,
            link: item.id === "contact" ? "/contact" : isHomePage ? item.href : `/${item.href}`,
          }))}
          socialItems={[
            { label: "GitHub", link: "https://github.com/kaiumallimon" },
            { label: "LinkedIn", link: "https://linkedin.com/in/kaiumallimon" },
          ]}
          displaySocials
          displayItemNumbering
          menuButtonColor="#fff"
          openMenuButtonColor="#fff"
          accentColor="#f97316"
          isFixed={false}
          changeMenuColorOnOpen={false}
          onMenuOpen={() => setMobileMenuOpen(true)}
          onMenuClose={() => setMobileMenuOpen(false)}
        />
      </div>

      {/* Floating Mobile Bottom Navigation Dock (< md; omitted on /contact) */}
      {!isContactPage && (
        <div
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 md:hidden transition-all duration-300 ease-out ${
            isFabVisible
              ? "translate-y-0 opacity-100 pointer-events-auto"
              : "translate-y-20 opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex items-center select-none">
            {/* CTA: Let's talk */}
            <Link
              href="/contact"
              prefetch={false}
              className="group flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] py-3 pl-6 pr-5 shadow-[0_18px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-saturate-150 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-white/40 hover:bg-white/[0.14]"
              aria-label="Contact / Let's talk"
            >
              <span>Let&apos;s talk</span>
              <RiArrowRightUpLine className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
