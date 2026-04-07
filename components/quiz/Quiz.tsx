"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A simple multiple-choice quiz block.
 *
 * Each question is rendered with selectable options. Once the user submits,
 * we lock the answers, color-code right/wrong, and reveal the explanation.
 * Replay button resets state. All state is local — no server round-trip.
 */

export type QuizOption = {
  id: string;
  label: React.ReactNode;
};

export type QuizQuestion = {
  id: string;
  prompt: React.ReactNode;
  options: QuizOption[];
  correctId: string;
  explanation: React.ReactNode;
};

type QuizProps = {
  title?: string;
  questions: QuizQuestion[];
};

export function Quiz({ title = "Check your understanding", questions }: QuizProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = questions.every((q) => answers[q.id]);
  const score = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctId ? 1 : 0),
    0,
  );

  function reset() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section className="my-10 rounded-2xl border border-border bg-bg-elev p-6 shadow-sm">
      <header className="mb-5 flex items-baseline justify-between gap-3">
        <h3 className="text-xl font-bold text-fg">{title}</h3>
        {submitted && (
          <span className="rounded-md bg-accent/15 px-2.5 py-1 text-sm font-semibold text-accent">
            {score} / {questions.length}
          </span>
        )}
      </header>

      <ol className="space-y-7">
        {questions.map((q, qi) => {
          const chosen = answers[q.id];
          const isCorrect = chosen === q.correctId;
          return (
            <li key={q.id}>
              <p className="font-medium text-fg">
                <span className="mr-2 text-fg-muted">Q{qi + 1}.</span>
                {q.prompt}
              </p>
              <ul className="mt-3 space-y-2">
                {q.options.map((opt) => {
                  const selected = chosen === opt.id;
                  let stateClass =
                    "border-border bg-bg-soft hover:border-accent/60 hover:bg-accent/5";
                  if (submitted) {
                    if (opt.id === q.correctId) {
                      stateClass = "border-ok bg-ok/10 text-fg";
                    } else if (selected && !isCorrect) {
                      stateClass = "border-danger bg-danger/10 text-fg";
                    } else {
                      stateClass = "border-border bg-bg-soft opacity-70";
                    }
                  } else if (selected) {
                    stateClass = "border-accent bg-accent/10 text-fg";
                  }
                  return (
                    <li key={opt.id}>
                      <button
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((cur) => ({ ...cur, [q.id]: opt.id }))
                        }
                        className={cn(
                          "block w-full rounded-md border px-3 py-2 text-left text-sm transition-colors disabled:cursor-default",
                          stateClass,
                        )}
                      >
                        <span className="mr-2 font-mono text-xs text-fg-muted">
                          {opt.id}.
                        </span>
                        {opt.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {submitted && (
                <div
                  className={cn(
                    "mt-3 rounded-md border-l-4 px-3 py-2 text-sm",
                    isCorrect
                      ? "border-l-ok bg-ok/5 text-fg"
                      : "border-l-danger bg-danger/5 text-fg",
                  )}
                >
                  <span className="font-semibold">
                    {isCorrect ? "Correct." : "Not quite."}
                  </span>{" "}
                  {q.explanation}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            disabled={!allAnswered}
            className={cn(
              "rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90",
              "disabled:cursor-not-allowed disabled:opacity-50",
            )}
          >
            Check answers
          </button>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="rounded-md border border-border bg-bg-elev px-4 py-2 text-sm font-medium text-fg hover:bg-bg-soft"
          >
            Try again
          </button>
        )}
        {!allAnswered && !submitted && (
          <span className="text-xs text-fg-muted">
            Answer every question to check.
          </span>
        )}
      </div>
    </section>
  );
}
