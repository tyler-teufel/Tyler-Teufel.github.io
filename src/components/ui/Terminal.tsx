"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TERMINAL_SCRIPT, TERMINAL_COMMANDS, SITE } from "@/lib/constants";

type Line =
  | { kind: "prompt"; text: string }
  | { kind: "output"; text: string }
  | { kind: "error"; text: string };

type Phase = "typing" | "interactive";

const TYPING_SPEED = 42; // ms per character
const PROMPT_PREFIX = "tyler@portfolio:~$";

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [phase, setPhase] = useState<Phase>("typing");
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom whenever lines change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  // Focus input when entering interactive mode
  useEffect(() => {
    if (phase === "interactive") {
      inputRef.current?.focus();
    }
  }, [phase]);

  // Run the auto-play script
  useEffect(() => {
    let cancelled = false;

    async function runScript() {
      for (const step of TERMINAL_SCRIPT) {
        if (cancelled) return;

        await new Promise<void>((res) => setTimeout(res, step.delay));
        if (cancelled) return;

        if (step.type === "prompt") {
          // Typewriter for the command text
          const chars = step.text.split("");
          setLines((prev) => [...prev, { kind: "prompt", text: "" }]);

          for (let i = 0; i < chars.length; i++) {
            if (cancelled) return;
            await new Promise<void>((res) => setTimeout(res, TYPING_SPEED));
            setLines((prev) => {
              const next = [...prev];
              const last = next[next.length - 1];
              if (last.kind === "prompt") {
                next[next.length - 1] = { kind: "prompt", text: last.text + chars[i] };
              }
              return next;
            });
          }
        } else {
          // Output lines — appear instantly
          setLines((prev) => [
            ...prev,
            { kind: "output", text: step.text },
          ]);
        }
      }

      if (!cancelled) setPhase("interactive");
    }

    runScript();
    return () => { cancelled = true; };
  }, []);

  const runCommand = useCallback((raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setLines((prev) => [...prev, { kind: "prompt", text: raw.trim() }]);
    setHistory((h) => [raw.trim(), ...h].slice(0, 50));
    setHistoryIdx(-1);
    setInputValue("");

    const response = TERMINAL_COMMANDS[cmd];

    if (!response) {
      setLines((prev) => [
        ...prev,
        { kind: "error", text: `command not found: ${cmd}\ntype 'help' to see available commands.` },
      ]);
      return;
    }

    if (response === "__CLEAR__") {
      setLines([]);
      return;
    }

    // Handle external link commands
    if (cmd === "github") {
      window.open(SITE.github, "_blank", "noopener,noreferrer");
    }
    if (cmd === "linkedin") {
      window.open(SITE.linkedin, "_blank", "noopener,noreferrer");
    }

    setLines((prev) => [...prev, { kind: "output", text: response }]);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(inputValue);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInputValue(history[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = Math.max(historyIdx - 1, -1);
      setHistoryIdx(nextIdx);
      setInputValue(nextIdx === -1 ? "" : (history[nextIdx] ?? ""));
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <div
      className="
        w-full max-w-3xl mx-auto
        rounded-lg overflow-hidden
        border border-[var(--color-border)]
        bg-[var(--color-bg-surface)]
        terminal-scanline
        shadow-2xl
        box-glow-teal
      "
      onClick={() => phase === "interactive" && inputRef.current?.focus()}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[var(--color-bg-elevated)] border-b border-[var(--color-border)]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="font-mono text-xs text-[var(--color-text-muted)] ml-3 select-none">
          tyler@portfolio — bash
        </span>
      </div>

      {/* Terminal body */}
      <div
        className="
          font-code text-sm leading-relaxed
          px-5 py-4
          min-h-[320px] max-h-[480px]
          overflow-y-auto
          cursor-text
        "
        style={{ scrollbarWidth: "thin" }}
      >
        {/* Welcome banner */}
        <div className="mb-3 text-[var(--color-text-muted)] select-none">
          <span className="text-[var(--color-accent-teal)]">⬡</span>
          {" "}<span>portfolio v1.0.0</span>
          {" "}·{" "}
          <span>next.js {"{"}app{"}"}</span>
          {" "}·{" "}
          <span className="text-[var(--color-accent-amber)]">interactive terminal</span>
        </div>

        {/* Rendered lines */}
        <AnimatePresence initial={false}>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.12 }}
              className="mb-1"
            >
              {line.kind === "prompt" && (
                <div className="flex items-start gap-2">
                  <span className="text-[var(--color-accent-teal)] shrink-0 select-none">
                    {PROMPT_PREFIX}
                  </span>
                  <span className="text-[var(--color-text-primary)] break-all">
                    {line.text}
                    {/* Blink cursor on last prompt during typing phase */}
                    {phase === "typing" && i === lines.length - 1 && (
                      <span className="cursor-blink text-[var(--color-accent-teal)]">▋</span>
                    )}
                  </span>
                </div>
              )}
              {line.kind === "output" && (
                <pre
                  className="text-[var(--color-text-muted)] whitespace-pre-wrap break-words pl-0 font-code text-sm"
                >
                  {line.text}
                </pre>
              )}
              {line.kind === "error" && (
                <pre
                  className="text-[var(--color-accent-coral)] whitespace-pre-wrap break-words font-code text-sm"
                >
                  {line.text}
                </pre>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Interactive input line */}
        {phase === "interactive" && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[var(--color-accent-teal)] shrink-0 select-none">
              {PROMPT_PREFIX}
            </span>
            <div className="relative flex-1 flex items-center">
              <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="
                  w-full bg-transparent border-none outline-none
                  font-code text-sm text-[var(--color-text-primary)]
                  caret-[var(--color-accent-teal)]
                "
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                aria-label="Terminal input"
              />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-5 py-2 border-t border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
        <span className="font-mono text-[10px] text-[var(--color-text-faint)]">
          {phase === "typing" ? "autorun..." : "ready"}
        </span>
        {phase === "interactive" && (
          <span className="font-mono text-[10px] text-[var(--color-text-faint)]">
            ↑↓ history · ctrl+l clear
          </span>
        )}
      </div>
    </div>
  );
}
