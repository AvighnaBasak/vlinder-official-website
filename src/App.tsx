import { Navbar } from "@/components/ui/navbar";
import { FeaturesGrid } from "@/components/ui/features-grid";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { DownloadSection } from "@/components/ui/download-table";
import { Footer } from "@/components/ui/footer-section";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Github, ArrowDown } from "lucide-react";

import mainscreenImg from "../demoimg/mainscreen.png";
import adblockImg from "../demoimg/adblock.png";
import torvpnImg from "../demoimg/torvpn.png";
import normalImg from "../demoimg/normal.png";
import incognitoImg from "../demoimg/incognito.png";

const DOWNLOAD_URL =
  "https://github.com/AvighnaBasak/Vlinder-Browser/releases/download/electron-browser/Vlinder-Setup-2.1.0.exe";

const versions = [
  {
    name: "Vlinder v2.1.0",
    version: "2.1.0",
    date: "2025",
    downloadUrl: DOWNLOAD_URL,
    badge: "Latest",
  },
  {
    name: "Vlinder v1.0.0",
    version: "1.0.0",
    date: "01/11/2025",
    downloadUrl:
      "https://github.com/AvighnaBasak/Vlinder-Browser/releases/download/browser/Vlinder-Setup.zip",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.15 + i * 0.15,
      ease: [0.25, 0.4, 0.25, 1],
    },
  }),
};

function App() {
  const scrollRef = useRef(null);
  const showcaseRef = useRef(null);
  const isScrollInView = useInView(scrollRef, { once: true, margin: "-150px" });
  const isShowcaseInView = useInView(showcaseRef, {
    once: true,
    margin: "-80px",
  });

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Background radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(41,151,255,0.06),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_60%_at_50%_60%,rgba(120,80,255,0.04),transparent_70%)]" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative z-10 text-center max-w-5xl">
          <motion.h1
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-[5rem] sm:text-[7rem] md:text-[9rem] lg:text-[11rem] font-bold tracking-[-0.04em] leading-[0.85] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40"
          >
            Vlinder
          </motion.h1>

          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-xl md:text-2xl lg:text-3xl text-white/50 mt-6 font-light tracking-tight"
          >
            The browser that respects you.
          </motion.p>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm md:text-base text-white/25 mt-3 font-light tracking-wide"
          >
            Privacy-first. Ad-free. Open source.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-12"
          >
            <a
              href={DOWNLOAD_URL}
              className="group flex items-center gap-2.5 bg-white text-black font-medium text-sm px-7 py-3 rounded-full hover:bg-white/90 transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              Download
            </a>
            <a
              href="https://github.com/AvighnaBasak/Vlinder-Browser"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-white/[0.06] border border-white/[0.1] text-white/80 font-medium text-sm px-7 py-3 rounded-full hover:bg-white/[0.1] hover:text-white transition-all duration-200"
            >
              <Github className="w-4 h-4" />
              View on GitHub
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4 text-white/20" />
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </section>

      {/* ─── PRODUCT SCREENSHOT ─── */}
      <motion.section
        ref={scrollRef}
        className="relative w-full bg-black"
        initial={{ opacity: 0, y: 60 }}
        animate={
          isScrollInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }
        }
        transition={{ duration: 1, ease: [0.25, 0.4, 0.25, 1] }}
      >
        <ContainerScroll
          titleComponent={
            <div className="space-y-4 mb-20">
              <p className="text-xs md:text-sm font-medium tracking-widest uppercase text-[#2997FF]">
                Introducing
              </p>
              <h2 className="text-3xl md:text-6xl font-bold tracking-tight text-white">
                Vlinder v2
              </h2>
              <p className="text-base md:text-lg text-white/30 font-light max-w-xl mx-auto">
                Ground-up rewrite. New architecture. New UI. Dozens of features
                that were never possible before.
              </p>
            </div>
          }
        >
          <img
            src={mainscreenImg}
            alt="Vlinder Browser — main interface showing sidebar navigation, tabs, and search"
            className="mx-auto rounded-lg object-cover h-full object-left-top"
            draggable={false}
          />
        </ContainerScroll>
      </motion.section>

      {/* ─── FEATURES BENTO GRID ─── */}
      <FeaturesGrid adblockImg={adblockImg} torvpnImg={torvpnImg} />

      {/* ─── SHOWCASE GALLERY ─── */}
      <section id="showcase" className="relative py-32 px-6">
        <div ref={showcaseRef} className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isShowcaseInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
              See it in action.
            </h2>
            <p className="text-lg text-white/40 mt-4 font-light">
              Privacy features you can see, controls you can trust.
            </p>
          </motion.div>

          {/* Incognito comparison */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isShowcaseInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.25, 0.4, 0.25, 1],
            }}
            className="mb-6"
          >
            <div className="rounded-2xl bg-[#111111] border border-white/[0.04] p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                <div className="flex-1 text-center md:text-left">
                  <p className="text-xs font-medium tracking-widest uppercase text-red-400/80 mb-3">
                    Incognito Mode
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    Browse without a trace.
                  </h3>
                  <p className="text-sm text-white/35 mt-3 leading-relaxed max-w-md">
                    Ephemeral sessions using non-persistent Electron partitions.
                    No cookies, cache, history, or local storage survives after
                    the window closes. The butterfly turns red so you always know.
                  </p>
                </div>
                <div className="flex items-center gap-8 md:gap-12">
                  <div className="text-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center overflow-hidden">
                      <img
                        src={normalImg}
                        alt="Normal mode — white butterfly"
                        className="w-full h-full object-contain p-2"
                      />
                    </div>
                    <p className="text-[11px] text-white/30 mt-2.5 font-medium">
                      Normal
                    </p>
                  </div>
                  <div className="text-white/15 text-2xl font-light select-none">
                    vs
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/[0.04] border border-red-500/10 flex items-center justify-center overflow-hidden">
                      <img
                        src={incognitoImg}
                        alt="Incognito mode — red butterfly"
                        className="w-full h-full object-contain p-2"
                      />
                    </div>
                    <p className="text-[11px] text-red-400/60 mt-2.5 font-medium">
                      Incognito
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Feature screenshots row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isShowcaseInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.25, 0.4, 0.25, 1],
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="rounded-2xl bg-[#111111] border border-white/[0.04] p-6 md:p-8">
              <p className="text-xs font-medium tracking-widest uppercase text-blue-400/70 mb-2">
                Content Blocking
              </p>
              <h3 className="text-lg font-semibold text-white tracking-tight mb-1">
                Three tiers of protection.
              </h3>
              <p className="text-sm text-white/30 mb-5">
                Off, Standard, or Maximum. Powered by the Ghostery engine with
                YouTube ad blocking at network and player level.
              </p>
              <div className="rounded-xl overflow-hidden border border-white/[0.04]">
                <img
                  src={adblockImg}
                  alt="Ad blocker settings — three blocking tiers"
                  className="w-full"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#111111] border border-white/[0.04] p-6 md:p-8">
              <p className="text-xs font-medium tracking-widest uppercase text-purple-400/70 mb-2">
                Tor Network
              </p>
              <h3 className="text-lg font-semibold text-white tracking-tight mb-1">
                One toggle. Full anonymity.
              </h3>
              <p className="text-sm text-white/30 mb-5">
                Route all browser traffic through the Tor anonymity network.
                Request a new identity and exit node IP on demand.
              </p>
              <div className="rounded-xl overflow-hidden border border-white/[0.04]">
                <img
                  src={torvpnImg}
                  alt="Tor VPN proxy toggle"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Tech stack badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isShowcaseInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: [0.25, 0.4, 0.25, 1],
            }}
            className="mt-16 text-center"
          >
            <p className="text-xs text-white/20 uppercase tracking-widest mb-5">
              Built with
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Electron 37",
                "React 19",
                "TypeScript 5.9",
                "Tailwind CSS 4",
                "Vite 7",
                "Framer Motion",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full text-xs text-white/30 bg-white/[0.03] border border-white/[0.05] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── DOWNLOAD TABLE ─── */}
      <DownloadSection versions={versions} />

      {/* ─── FINAL CTA ─── */}
      <section className="relative py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white"
          >
            Ready to switch?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-base text-white/35 mt-4 font-light"
          >
            Free, open-source, and built for people who care about their
            privacy.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10"
          >
            <a
              href={DOWNLOAD_URL}
              className="inline-flex items-center gap-2.5 bg-white text-black font-medium text-sm px-8 py-3.5 rounded-full hover:bg-white/90 transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              Download Vlinder
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <Footer />
    </div>
  );
}

export default App;
