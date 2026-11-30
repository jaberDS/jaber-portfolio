"use client";

import { motion, useReducedMotion } from "framer-motion";

const modules = [
  { name: "SOC / SIEM", tools: "Wazuh · Splunk", status: "ACTIVE" },
  { name: "DEVSECOPS", tools: "CI/CD · SAST · DAST", status: "ACTIVE" },
  { name: "CLOUD SECURITY", tools: "AWS · Azure", status: "READY" },
];

export default function SecurityPanel() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 35, rotateX: 5 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduceMotion ? undefined : { y: -5, scale: 1.01 }}
      style={{ transformPerspective: 1000 }}
      className="relative"
    >
      <div className="absolute -inset-5 rounded-3xl bg-cyan-400/[0.03] blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#090e16]/90 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <div className="flex gap-2">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
            <span className="h-2 w-2 rounded-full bg-green-400/70" />
          </div>
          <span className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
            SENTINEL_CORE / STATUS
          </span>
        </div>

        <div className="p-6">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Security Operations
              </div>
              <div className="mt-2 text-2xl font-semibold">
                Security<span className="text-cyan-400">.online</span>
              </div>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/[0.05]">
              <motion.div
                animate={reduceMotion ? undefined : { opacity: [1, 0.35, 1], scale: [1, 1.25, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_15px_#67e8f9]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {modules.map((module, index) => (
              <motion.div
                key={module.name}
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.55 + index * 0.15 }}
                whileHover={reduceMotion ? undefined : { x: 5 }}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 transition-colors hover:border-cyan-400/30"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-slate-300">
                    {module.name}
                  </span>
                  <span className="font-mono text-[8px] text-cyan-400">
                    ● {module.status}
                  </span>
                </div>

                <div className="mt-2 font-mono text-[9px] text-slate-600">
                  {module.tools}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 border-t border-white/[0.06] pt-5 font-mono text-[9px] text-slate-600">
            <div>&gt; monitoring_security_surface...</div>
            <div>&gt; analyzing_threat_vectors...</div>
            <div className="text-cyan-400/70">
              &gt; engineer_ready_for_deployment_
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
