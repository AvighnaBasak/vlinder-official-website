import { Download } from "lucide-react";
import { motion } from "framer-motion";

interface Version {
  name: string;
  date: string;
  downloadUrl: string;
}

interface DownloadTableProps {
  versions: Version[];
}

export function DownloadTable({ versions }: DownloadTableProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12">
      <h3 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80 mb-8">
        Versions to Download
      </h3>
      
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-4 px-6 text-sm font-semibold text-white/60 uppercase tracking-wider">
                Version
              </th>
              <th className="text-left py-4 px-6 text-sm font-semibold text-white/60 uppercase tracking-wider hidden sm:table-cell">
                Release Date
              </th>
              <th className="text-right py-4 px-6 text-sm font-semibold text-white/60 uppercase tracking-wider">
                Download
              </th>
            </tr>
          </thead>
          <tbody>
            {versions.map((version, index) => (
              <motion.tr
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors"
              >
                <td className="py-4 px-6">
                  <div className="flex flex-col">
                    <span className="text-white font-medium">{version.name}</span>
                    <span className="text-white/40 text-sm sm:hidden">{version.date}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-white/60 hidden sm:table-cell">
                  {version.date}
                </td>
                <td className="py-4 px-6 text-right">
                  <button
                    onClick={() => window.open(version.downloadUrl, '_blank')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500/20 to-rose-500/20 border border-white/10 text-white hover:border-white/20 hover:from-indigo-500/30 hover:to-rose-500/30 transition-all duration-300"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

