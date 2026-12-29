import { GitHubDark, GitHubLight, Instagram, Facebook, Telegram, Chrome } from "developer-icons";
import { GlassButtonGroup, GlassButtonGroupItem } from "@/components/liquid-glass";

export default function Footer() {
  const year = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Chrome className="w-5 h-5" />,
      href: "https://ask-sila-anything.vercel.app",
      label: "Website",
    },
    {
      icon: <Telegram className="w-5 h-5" />,
      href: "https://t.me/siladc",
      label: "Telegram",
    },
    {
      icon: (
        <>
          <GitHubLight className="w-5 h-5 dark:hidden" />
          <GitHubDark className="w-5 h-5 hidden dark:block" />
        </>
      ),
      href: "https://github.com/sila911",
      label: "GitHub",
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      href: "https://www.instagram.com/siladc/",
      label: "Instagram",
    },
    {
      icon: <Facebook className="w-5 h-5" />,
      href: "https://www.facebook.com/silaadc",
      label: "Facebook",
    },
  ];

  return (
    <footer className="relative w-full max-w-2xl mx-auto mt-6 px-2 sm:px-0">
      <div className="relative mb-6 rounded-[2rem] bg-white/45 dark:bg-slate-900/35 backdrop-blur-2xl border border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(15,23,42,0.06)] overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

        <div className="relative z-10 px-6 py-8 flex flex-col items-center gap-5">
          <div className="text-center space-y-1.5">
            <h2
              className="text-2xl sm:text-3xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-indigo-400 to-purple-500"
              style={{ fontFamily: "'Racing Sans One', sans-serif" }}
            >
              Ask Sila Anything
            </h2>
            <p className="text-xs sm:text-sm text-[color:var(--app-muted)] max-w-xs mx-auto leading-relaxed">
              Ask me anything anonymously · Get styled answers · Drop reactions &amp; comments
            </p>
          </div>

          <GlassButtonGroup aria-label="Sila social links" size="lg">
            {socialLinks.map(({ icon, href, label }) => (
              <GlassButtonGroupItem key={label} asChild aria-label={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" title={label}>
                  {icon}
                </a>
              </GlassButtonGroupItem>
            ))}
          </GlassButtonGroup>

          <p className="text-[11px] sm:text-xs text-[color:var(--app-muted)] tracking-wide">
            © {year} Ask Sila Anything. All rights reserved.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 bottom-0 text-center font-extrabold leading-none tracking-widest overflow-hidden"
          style={{
            fontFamily: "'Racing Sans One', sans-serif",
            fontSize: "clamp(2.2rem, 8vw, 4.75rem)",
            color: "transparent",
            WebkitTextStroke: "1px rgba(148,163,184,0.08)",
            paddingBottom: "0.15em",
          }}
        >
          ASK SILA ANYTHING
        </div>
      </div>
    </footer>
  );
}
