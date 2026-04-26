import { Download } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Version {
  name: string;
  version: string;
  date: string;
  downloadUrl: string;
  badge?: string;
}

interface DownloadSectionProps {
  versions: Version[];
}

export function DownloadSection({ versions }: DownloadSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="download" className="relative py-32 px-6">
      <div ref={ref} className="max-w-[800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
            Download Vlinder
          </h2>
          <p className="text-base text-white/40 mt-4 font-light">
            Free and open-source. Available for Windows, macOS, and Linux.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.25, 0.4, 0.25, 1],
          }}
          className="overflow-hidden rounded-2xl border border-white/[0.06] bg-[#111111]"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left py-4 px-6 text-xs font-medium text-white/30 uppercase tracking-wider">
                  Version
                </th>
                <th className="text-left py-4 px-6 text-xs font-medium text-white/30 uppercase tracking-wider hidden sm:table-cell">
                  Release Date
                </th>
                <th className="text-right py-4 px-6 text-xs font-medium text-white/30 uppercase tracking-wider">
                  Download
                </th>
              </tr>
            </thead>
            <tbody>
              {versions.map((version, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: 0.25 + index * 0.08,
                    duration: 0.5,
                  }}
                  className="border-b border-white/[0.03] last:border-0 hover:bg-white/[0.02] transition-colors duration-300"
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div>
                        <span className="text-white font-medium text-sm">
                          {version.name}
                        </span>
                        {version.badge && (
                          <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#2997FF]/15 text-[#2997FF] border border-[#2997FF]/20">
                            {version.badge}
                          </span>
                        )}
                        <span className="text-white/30 text-xs sm:hidden block mt-0.5">
                          {version.date}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-white/40 text-sm hidden sm:table-cell">
                    {version.date}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      onClick={() =>
                        window.open(version.downloadUrl, "_blank")
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium bg-white/[0.05] border border-white/[0.08] text-white/80 hover:bg-white/[0.1] hover:text-white transition-all duration-300"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Download</span>
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}
