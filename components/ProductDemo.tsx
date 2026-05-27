"use client";

import { Player } from "@remotion/player";
import { Demo } from "@/remotion/Demo";

export function ProductDemo() {
  return (
    <section className="bg-cream/60">
      <div className="mx-auto max-w-[1280px] px-6 pb-20 pt-16 sm:px-10 md:pb-28 md:pt-24">
        <div className="mb-6 flex items-baseline justify-between">
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-px w-10 bg-ink"
              aria-hidden="true"
            />
            <span className="text-[11px] uppercase tracking-[0.24em] text-ink/80">
              Product demo
            </span>
          </div>
          <span className="hidden text-[11px] uppercase tracking-[0.24em] text-muted sm:block">
            Same dose · Zero extra minutes
          </span>
        </div>

        <div className="relative overflow-hidden border border-rule/80 bg-bone">
          <Player
            component={Demo}
            durationInFrames={180}
            compositionWidth={1600}
            compositionHeight={900}
            fps={30}
            autoPlay
            loop
            controls={false}
            style={{
              width: "100%",
              aspectRatio: "16 / 9",
              display: "block",
            }}
          />
        </div>

        <p className="mt-4 max-w-[680px] text-[14px] text-muted">
          Two routines, same therapeutic dose. The mask costs you ten dedicated
          minutes and you skip it. The mirror folds 660nm + 850nm into the five
          minutes you already spend.
        </p>
      </div>
    </section>
  );
}
