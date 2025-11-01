import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, Instagram, Linkedin } from 'lucide-react';
import butterflyLogo from './vlinder-butterfly.png';

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: 'Product',
    links: [
      { title: 'Features', href: '#features' },
      { title: 'Download', href: '#download' },
      { title: 'Image', href: '#screenshot' },
    ],
  },
  {
    label: 'Social Links',
    links: [
      { title: 'GitHub', href: 'https://github.com/AvighnaBasak', icon: Github },
      { title: 'Instagram', href: 'https://www.instagram.com/kira.html_/?hl=en', icon: Instagram },
      { title: 'LinkedIn', href: 'https://www.linkedin.com/in/avighna-basak-8a0405371/', icon: Linkedin },
    ],
  },
];

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const AnimatedContainer = ({ delay = 0.1, className, children }: { delay?: number; className?: string; children: React.ReactNode }) => {
    if (shouldReduceMotion) {
      return <div className={className}>{children}</div>;
    }

    return (
      <motion.div
        initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
        whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.8 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <footer className="relative w-full bg-[#030303] border-t border-white/10">
      <div className="absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full blur" />

      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
          <AnimatedContainer className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={butterflyLogo} alt="Vlinder Browser" className="w-10 h-10" />
              <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300">
                Vlinder 
              </h3>
            </div>
            <p className="text-white/40 text-sm">
              © 2025 Vlinder. All rights reserved.
            </p>
            <p className="text-white/30 text-xs">
              Website and Browser made by Avighna Basak
            </p>
          </AnimatedContainer>

          <div className="mt-10 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            {footerLinks.map((section, index) => (
              <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
                <div className="mb-10 md:mb-0">
                  <h3 className="text-white/60 text-xs uppercase tracking-wider mb-4">{section.label}</h3>
                  <ul className="text-white/40 space-y-2 text-sm">
                    {section.links.map((link) => (
                      <li key={link.title}>
                        <a
                          href={link.href}
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="inline-flex items-center gap-2 hover:text-white transition-colors duration-300"
                        >
                          {link.icon && <link.icon className="size-4" />}
                          {link.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

