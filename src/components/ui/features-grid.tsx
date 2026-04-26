import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Shield,
  Globe,
  EyeOff,
  Palette,
  Lock,
  Columns2,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  colSpan?: string;
  image?: string;
  accent?: string;
}

export function FeaturesGrid({
  adblockImg,
  torvpnImg,
}: {
  adblockImg: string;
  torvpnImg: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const features: Feature[] = [
    {
      icon: Shield,
      title: "3-Tier Ad Blocker",
      description:
        "Powered by Ghostery. Blocks ads, trackers, popups, and YouTube video ads at both network and player level. No extensions needed.",
      colSpan: "md:col-span-2",
      image: adblockImg,
      accent: "from-blue-500/20 to-cyan-500/10",
    },
    {
      icon: Globe,
      title: "Built-in Tor Proxy",
      description:
        "Route all browser traffic through the Tor anonymity network with one toggle. Request a new identity on demand.",
      image: torvpnImg,
      accent: "from-purple-500/20 to-violet-500/10",
    },
    {
      icon: EyeOff,
      title: "Incognito Mode",
      description:
        "Fully ephemeral sessions using non-persistent partitions. No cookies, cache, history, or local storage survives.",
      accent: "from-red-500/15 to-orange-500/10",
    },
    {
      icon: Palette,
      title: "7 Custom Themes",
      description:
        "Graphite, Crimson, Rose, Ocean, Forest, Amethyst, and Glass. Includes a native transparency mode with frosted-glass aesthetics.",
      accent: "from-pink-500/15 to-purple-500/10",
    },
    {
      icon: Lock,
      title: "Password Manager",
      description:
        "Auto-capture and auto-fill credentials with OS keychain encryption. No cloud. No plaintext. No compromise.",
      accent: "from-green-500/15 to-emerald-500/10",
    },
    {
      icon: Columns2,
      title: "Tab Groups & Split Screen",
      description:
        "Drag tabs to group. 8 group colors. Side-by-side browsing with independent navigation in each pane.",
      colSpan: "md:col-span-2",
      accent: "from-amber-500/15 to-yellow-500/10",
    },
    {
      icon: Zap,
      title: "Low Memory",
      description:
        "Single-process architecture uses significantly less RAM than Chrome, even with dozens of tabs open.",
      accent: "from-cyan-500/15 to-blue-500/10",
    },
    {
      icon: ShieldCheck,
      title: "Zero Telemetry",
      description:
        "No tracking. No analytics. No data collection. 100% open-source under GPL-3.0.",
      accent: "from-emerald-500/15 to-green-500/10",
    },
  ];

  return (
    <section id="features" className="relative py-32 px-6">
      <div ref={ref} className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Everything built in.
          </h2>
          <p className="text-lg md:text-xl text-white/40 mt-4 max-w-2xl mx-auto font-light">
            No extensions. No compromises. Every feature you need, native and
            ready from the first launch.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
  isInView,
}: {
  feature: Feature;
  index: number;
  isInView: boolean;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: 0.1 + index * 0.08,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className={cn(
        "group relative overflow-hidden rounded-2xl",
        "bg-[#111111] border border-white/[0.04]",
        "hover:border-white/[0.08] transition-all duration-500",
        feature.colSpan
      )}
    >
      <div
        className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700",
          "bg-gradient-to-br",
          feature.accent
        )}
      />

      <div className="relative p-6 md:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.06] flex items-center justify-center group-hover:bg-white/[0.08] transition-colors duration-500">
            <Icon className="w-5 h-5 text-white/70" />
          </div>
          <h3 className="text-base font-semibold text-white tracking-tight">
            {feature.title}
          </h3>
        </div>
        <p className="text-sm text-white/40 leading-relaxed">
          {feature.description}
        </p>

        {feature.image && (
          <div className="mt-6 -mb-8 -mx-2 md:-mx-4">
            <div className="rounded-xl overflow-hidden border border-white/[0.04]">
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
