import { Github, Instagram, Linkedin } from "lucide-react";
import butterflyLogo from "./vlinder-butterfly.png";

const footerLinks = [
  {
    label: "Product",
    links: [
      { title: "Features", href: "#features" },
      { title: "Showcase", href: "#showcase" },
      { title: "Download", href: "#download" },
    ],
  },
  {
    label: "Connect",
    links: [
      {
        title: "GitHub",
        href: "https://github.com/AvighnaBasak",
        icon: Github,
      },
      {
        title: "Instagram",
        href: "https://www.instagram.com/kira.html_/?hl=en",
        icon: Instagram,
      },
      {
        title: "LinkedIn",
        href: "https://www.linkedin.com/in/avighna-basak-8a0405371/",
        icon: Linkedin,
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04]">
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src={butterflyLogo}
                alt="Vlinder"
                className="w-7 h-7"
              />
              <span className="text-white font-semibold text-sm tracking-tight">
                Vlinder
              </span>
            </div>
            <p className="text-white/25 text-xs leading-relaxed max-w-xs">
              The most feature-complete open-source Electron browser.
              Privacy-first, ad-free, and built for you.
            </p>
          </div>

          {footerLinks.map((section) => (
            <div key={section.label}>
              <h4 className="text-white/30 text-[11px] font-medium uppercase tracking-widest mb-4">
                {section.label}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-2 text-white/35 hover:text-white/70 text-sm transition-colors duration-200"
                    >
                      {"icon" in link && link.icon && (
                        <link.icon className="w-3.5 h-3.5" />
                      )}
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-xs">
            &copy; {new Date().getFullYear()} Vlinder. All rights reserved.
          </p>
          <p className="text-white/15 text-xs">
            Made by Avighna Basak
          </p>
        </div>
      </div>
    </footer>
  );
}
