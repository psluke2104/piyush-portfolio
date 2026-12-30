"use client";

import { useEffect, useState } from "react";
import AgentGraph from "@/components/home/agent-graph";

type Run = {
  readonly id: string;
  readonly label: string;
  readonly command: string;
  readonly lines: readonly (readonly [string, string])[];
  readonly hub: string;
  readonly idle: number;
  readonly graph: readonly (readonly [string, string])[];
};

export type { Run };

export default function AgentRun({ runs }: { runs: readonly Run[] }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [turn, setTurn] = useState(0);
  const run = runs[active];
  const done = shown >= run.lines.length;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(run.lines.length);
      return;
    }
    setShown(0);
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      i += 1;
      setShown(i);
      if (i < run.lines.length) timer = setTimeout(step, 620);
    };
    timer = setTimeout(step, 700);
    return () => clearTimeout(timer);
  }, [active, turn, run.lines.length]);

  return (
    <div className="pf-stage">
      <AgentGraph run={run} shown={shown} turn={turn} />
    <div className="pf-term">
      <div className="pf-term-bar" role="tablist" aria-label="Example agent runs">
        {runs.map((r, i) => (
          <button
            key={r.id}
            role="tab"
            aria-selected={i === active}
            className="pf-tab"
            onClick={() => setActive(i)}
          >
            {r.label}
          </button>
        ))}
        <button className="pf-replay" onClick={() => setTurn((t) => t + 1)}>
          Replay
        </button>
      </div>
      <div className="pf-term-body" role="tabpanel" aria-live="off">
        <div className="pf-cmd">{run.command}</div>
        {run.lines.slice(0, shown).map(([kind, msg]) => (
          <div className={`pf-line ${kind}`} key={`${run.id}-${turn}-${msg}`}>
            <span className="pf-kind">{kind}</span>
            <span className="pf-msg">{msg}</span>
          </div>
        ))}
        {!done && <span className="pf-caret" aria-hidden />}
      </div>
      <div className="pf-term-foot">
        Illustration of systems I have shipped. The results are real. Drag the graph to turn it.
      </div>
    </div>
    </div>
  );
}
