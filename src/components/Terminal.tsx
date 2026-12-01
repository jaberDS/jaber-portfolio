"use client";

import { useEffect, useRef, useState } from "react";

export default function Terminal({
  commands,
}: {
  commands: Record<string, string[]>;
}) {
  const [lines, setLines] = useState<string[]>(["Type 'help' to list commands."]);
  const [value, setValue] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  function run(command: string) {
    const cmd = command.trim().toLowerCase();
    const builtins: Record<string, string[]> = {
      help: ["help | whoami | skills | projects | contact | clear"],
      whoami: [
        "Jaber Boubaker - Cybersecurity engineering student @ ESPRIT",
        "Seeking a 6-month PFE internship from January 2027 (Ariana, Tunisia)",
      ],
    };

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    const output = builtins[cmd] ?? commands[cmd];

    setLines((current) => [
      ...current,
      `$ ${command}`,
      ...(cmd ? output ?? [`command not found: ${cmd}`] : []),
    ]);
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050a14] shadow-2xl shadow-cyan-500/5">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
        <span className="h-3 w-3 rounded-full bg-green-500/70" />
        <span className="ml-3 font-mono text-xs text-slate-400">portfolio-shell (simulated)</span>
      </div>

      <div
        className="h-64 overflow-y-auto p-4 font-mono text-sm text-slate-300"
        onClick={() => document.getElementById("tin")?.focus()}
      >
        {lines.map((line, index) => (
          <div key={index} className={line.startsWith("$") ? "text-cyan-300" : ""}>
            {line}
          </div>
        ))}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(value);
            setValue("");
          }}
          className="flex gap-2"
        >
          <span className="text-cyan-400">$</span>
          <input
            id="tin"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-label="Terminal command"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-white outline-none"
          />
        </form>
        <div ref={end} />
      </div>
    </div>
  );
}
