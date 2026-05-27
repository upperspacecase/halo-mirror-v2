"use client";

import { MirrorRender } from "./MirrorRender";

type Props = {
  onReserve: () => void;
};

export function Hero({ onReserve }: Props) {
  return (
    <section className="relative overflow-hidden">
      {/* Page eyebrow / wordmark — minimal, no nav bar */}
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 pt-8 sm:px-10 md:pt-10">
        <div className="flex items-baseline gap-2">
          <span className="block h-2.5 w-2.5 rounded-full bg-ember" aria-hidden="true" />
          <span className="text-[15px] font-medium tracking-tight text-ink">Halo Mirror</span>
        </div>
        <span className="hidden text-[12px] uppercase tracking-[0.22em] text-muted sm:block">
          First batch — pre-order
        </span>
      </div>

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-6 pb-16 pt-12 sm:px-10 md:gap-6 md:pb-24 md:pt-16 lg:grid-cols-12 lg:gap-8">
        {/* Copy column */}
        <div className="relative z-10 lg:col-span-6">
          <h1 className="display-tight font-display text-[44px] font-medium text-ink sm:text-[58px] md:text-[68px] lg:text-[72px]">
            The first clinical
            <br />
            red light dose in your
            <br />
            <span className="italic font-serif font-normal">5-minute routine.</span>
          </h1>

          <p className="mt-6 max-w-[460px] text-[17px] leading-snug text-ink/80 sm:text-[18px]">
            Clinical 660nm + 850nm LEDs integrated into the frame of a premium vanity mirror —
            the wavelengths Omnilux and Joovv use. Brush, wash, moisturize. The dose runs anyway.
          </p>

          <p className="mt-3 max-w-[460px] text-[15px] text-muted">
            For women 32–48 who own a $400 LED mask they haven't worn in a week.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex flex-col">
              <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
                Pre-order
              </span>
              <span className="font-display text-[28px] font-medium tracking-tight text-ink">
                $1,200{" "}
                <span className="text-[15px] font-normal text-muted">
                  · $50 refundable deposit
                </span>
              </span>
            </div>

            <button
              onClick={onReserve}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-none bg-ember px-7 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-bone transition-all duration-200 hover:bg-emberDeep focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bone"
            >
              Reserve with $50
              <svg
                width="18"
                height="10"
                viewBox="0 0 18 10"
                fill="none"
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path
                  d="M1 5H17M17 5L13 1M17 5L13 9"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3 text-[13px] text-muted">
            <span className="inline-block h-px w-6 bg-rule" aria-hidden="true" />
            <span>Ships Q3 2026 · 100 unit first batch · Deposit fully refundable</span>
          </div>
        </div>

        {/* Mirror visual column */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px]">
            {/* Ambient warm wash on background */}
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(60% 55% at 55% 50%, rgba(255,160,120,0.30) 0%, rgba(242,236,227,0) 70%)",
              }}
              aria-hidden="true"
            />
            <MirrorRender className="h-full w-full" />

            {/* Caption / hairline detail */}
            <div className="absolute bottom-1 left-0 hidden items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted sm:flex">
              <span className="inline-block h-px w-8 bg-rule" aria-hidden="true" />
              Model 01 · 28&quot; oval · clinical irradiance
            </div>
          </div>
        </div>
      </div>

      {/* Hairline divider to footer of hero */}
      <div className="mx-auto h-px max-w-[1280px] bg-rule/70" />
    </section>
  );
}
