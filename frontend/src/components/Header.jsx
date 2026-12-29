import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router-dom";
import { Moon, Sun1, Coffee } from "iconsax-react";
import { GlassButton } from "@/components/liquid-glass";
import { sounds } from "../utils/soundEffects";
import BuyMeCoffeeModal from "./modals/BuyMeCoffeeModal";

export default function Header() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));
  const [isCoffeeModalOpen, setIsCoffeeModalOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 10) {
        setShowHeader(true);
      } else if (currentScrollY > lastScrollY) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleThemeToggle = (e) => {
    sounds.playClick();
    const isAppearanceTransition =
      document.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isAppearanceTransition) {
      const html = document.documentElement;
      html.classList.toggle("dark");
      const nextThemeIsDark = html.classList.contains("dark");
      setIsDark(nextThemeIsDark);
      localStorage.setItem("theme", nextThemeIsDark ? "dark" : "light");
      return;
    }

    const x = e.clientX;
    const y = e.clientY;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(async () => {
      flushSync(() => {
        const html = document.documentElement;
        html.classList.toggle("dark");
        const nextThemeIsDark = html.classList.contains("dark");
        setIsDark(nextThemeIsDark);
        localStorage.setItem("theme", nextThemeIsDark ? "dark" : "light");
      });
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];
      document.documentElement.animate(
        { clipPath },
        {
          duration: 400,
          easing: "ease-in",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-[100] w-full max-w-4xl mx-auto flex justify-between items-center px-4 py-3 transition-transform duration-300 ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <GlassButton asChild size="md" className="!pl-2 !pr-4">
          <Link to="/" aria-label="Ask Sila Anything home" className="inline-flex items-center gap-2">
            <img
              src="/silaNav.png"
              alt="Sila profile"
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-sm font-semibold tracking-wide">Sila</span>
          </Link>
        </GlassButton>

        <div className="flex items-center gap-2">
          <GlassButton
            size="md"
            onClick={() => {
              sounds.playClick();
              setIsCoffeeModalOpen(true);
            }}
            aria-label="Buy me a coffee"
            className="w-10 !px-0"
          >
            <Coffee variant="Linear" />
          </GlassButton>

          <GlassButton
            size="md"
            onClick={handleThemeToggle}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="w-10 !px-0"
          >
            <span className={`theme-icon ${isDark ? "theme-icon--sun" : "theme-icon--moon"}`}>
              {isDark ? <Sun1 /> : <Moon />}
            </span>
          </GlassButton>
        </div>
      </header>
      <BuyMeCoffeeModal isOpen={isCoffeeModalOpen} onClose={() => setIsCoffeeModalOpen(false)} />
    </>
  );
}
