"use client";

import { useEffect, useState } from "react";

type Device =
  | "Omnilux Contour"
  | "CurrentBody Series 2"
  | "Dr. Dennis Gross"
  | "Other / none yet";

type Props = {
  open: boolean;
  onClose: () => void;
};

const DEVICES: { label: Device; credit: number }[] = [
  { label: "Omnilux Contour", credit: 200 },
  { label: "CurrentBody Series 2", credit: 175 },
  { label: "Dr. Dennis Gross", credit: 150 },
  { label: "Other / none yet", credit: 0 },
];

const SKIP_OPTIONS = [0, 1, 2, 3, 4, 5, 6, 7];

export function ReserveModal({ open, onClose }: Props) {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [device, setDevice] = useState<Device | null>(null);
  const [skipped, setSkipped] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const credit = DEVICES.find((d) => d.label === device)?.credit ?? 0;
  const annualSkipped = skipped !== null ? skipped * 52 : 0;

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setStep(0);
        setDevice(null);
        setSkipped(null);
        setName("");
        setEmail("");
        setSubmitting(false);
      }, 250);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitting(true);
    try {
      await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          device,
          skipped,
          credit,
          deposit: 50,
          unit: 1200,
        }),
      });
    } catch {
      // log-only endpoint; we proceed regardless for the test signal
    } finally {
      setSubmitting(false);
      setStep(3);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-title"
    >
      {/* Backdrop */}
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute inset-0 cursor-pointer bg-ink/55 backdrop-blur-md transition-opacity duration-200"
      />

      {/* Sheet */}
      <div className="relative z-10 w-full max-w-[560px] overflow-hidden border border-rule bg-bone shadow-[0_30px_80px_rgba(22,19,16,0.25)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-rule px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-ember" aria-hidden="true" />
            <span className="text-[12px] uppercase tracking-[0.22em] text-muted">
              {step < 3 ? `Step ${step + 1} of 3` : "Reserved"}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="cursor-pointer text-muted transition-colors hover:text-ink"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M2 2L16 16M16 2L2 16"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>

        <div className="px-6 py-7 sm:px-8 sm:py-9">
          {step === 0 ? (
            <SunkCostStep
              device={device}
              setDevice={setDevice}
              onNext={() => setStep(1)}
            />
          ) : null}
          {step === 1 ? (
            <LossAversionStep
              skipped={skipped}
              setSkipped={setSkipped}
              device={device}
              credit={credit}
              onNext={() => setStep(2)}
              onBack={() => setStep(0)}
            />
          ) : null}
          {step === 2 ? (
            <DepositStep
              name={name}
              email={email}
              setName={setName}
              setEmail={setEmail}
              credit={credit}
              annualSkipped={annualSkipped}
              submitting={submitting}
              onSubmit={handleSubmit}
              onBack={() => setStep(1)}
            />
          ) : null}
          {step === 3 ? <ConfirmStep email={email} /> : null}
        </div>
      </div>
    </div>
  );
}

function SunkCostStep({
  device,
  setDevice,
  onNext,
}: {
  device: Device | null;
  setDevice: (d: Device) => void;
  onNext: () => void;
}) {
  return (
    <div>
      <h2
        id="reserve-title"
        className="font-display text-[28px] font-medium leading-[1.05] tracking-tight text-ink sm:text-[32px]"
      >
        Which LED device do you already own?
      </h2>
      <p className="mt-3 text-[14px] text-muted">
        Mask-owners get a credit toward their deposit. Your existing device is
        the treatment — the mirror is the delivery system that gets you to
        actually use it.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-2">
        {DEVICES.map((d) => {
          const selected = device === d.label;
          return (
            <button
              key={d.label}
              onClick={() => setDevice(d.label)}
              className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 text-left transition-all duration-150 ${
                selected
                  ? "border-ink bg-ink text-bone"
                  : "border-rule bg-transparent text-ink hover:border-ink/60"
              }`}
            >
              <span className="text-[15px] tracking-tight">{d.label}</span>
              {d.credit > 0 ? (
                <span
                  className={`text-[12px] uppercase tracking-[0.18em] ${
                    selected ? "text-emberSoft" : "text-ember"
                  }`}
                >
                  ${d.credit} credit
                </span>
              ) : (
                <span
                  className={`text-[12px] uppercase tracking-[0.18em] ${
                    selected ? "text-bone/55" : "text-muted"
                  }`}
                >
                  No credit
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button
        onClick={onNext}
        disabled={!device}
        className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-ember px-6 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-bone transition-all duration-200 hover:bg-emberDeep disabled:cursor-not-allowed disabled:bg-rule disabled:text-muted"
      >
        Continue
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
          <path
            d="M1 5H15M15 5L11 1M15 5L11 9"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="square"
          />
        </svg>
      </button>
    </div>
  );
}

function LossAversionStep({
  skipped,
  setSkipped,
  device,
  credit,
  onNext,
  onBack,
}: {
  skipped: number | null;
  setSkipped: (n: number) => void;
  device: Device | null;
  credit: number;
  onNext: () => void;
  onBack: () => void;
}) {
  const annualSkipped = skipped !== null ? skipped * 52 : 0;
  const costPerUsedSession =
    skipped !== null && skipped < 7
      ? (395 / Math.max(1, (7 - skipped) * 52)).toFixed(2)
      : null;

  return (
    <div>
      <h2 className="font-display text-[28px] font-medium leading-[1.05] tracking-tight text-ink sm:text-[32px]">
        How many sessions did you skip last week?
      </h2>
      <p className="mt-3 text-[14px] text-muted">
        Be honest. The number doesn't change your deposit — it changes the math
        you're carrying.
      </p>

      <div className="mt-6 grid grid-cols-8 gap-2">
        {SKIP_OPTIONS.map((n) => {
          const selected = skipped === n;
          return (
            <button
              key={n}
              onClick={() => setSkipped(n)}
              className={`flex cursor-pointer items-center justify-center border py-3 text-[16px] font-medium transition-all duration-150 ${
                selected
                  ? "border-ink bg-ink text-bone"
                  : "border-rule bg-transparent text-ink hover:border-ink/60"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>

      {skipped !== null ? (
        <div className="mt-6 border-l-2 border-ember bg-cream/40 px-5 py-4">
          <div className="text-[12px] uppercase tracking-[0.22em] text-muted">
            That works out to
          </div>
          <div className="mt-1.5 font-display text-[26px] font-medium leading-tight tracking-tight text-ink">
            <span className="text-ember">{annualSkipped}</span> skipped doses a
            year.
          </div>
          {costPerUsedSession && device !== "Other / none yet" ? (
            <div className="mt-2 text-[13px] text-muted">
              Your {device ?? "mask"} cost roughly{" "}
              <span className="text-ink">${costPerUsedSession}</span> per used
              session. Stop the leak.
            </div>
          ) : (
            <div className="mt-2 text-[13px] text-muted">
              Each skipped session is a dose you paid for and didn't take.
            </div>
          )}
        </div>
      ) : null}

      <div className="mt-7 flex items-center gap-3">
        <button
          onClick={onBack}
          className="cursor-pointer text-[13px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={skipped === null}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-ember px-6 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-bone transition-all duration-200 hover:bg-emberDeep disabled:cursor-not-allowed disabled:bg-rule disabled:text-muted"
        >
          {credit > 0 ? `Apply $${credit} credit · Continue` : "Continue"}
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none">
            <path
              d="M1 5H15M15 5L11 1M15 5L11 9"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="square"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

function DepositStep({
  name,
  email,
  setName,
  setEmail,
  credit,
  annualSkipped,
  submitting,
  onSubmit,
  onBack,
}: {
  name: string;
  email: string;
  setName: (v: string) => void;
  setEmail: (v: string) => void;
  credit: number;
  annualSkipped: number;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}) {
  return (
    <form onSubmit={onSubmit}>
      <h2 className="font-display text-[28px] font-medium leading-[1.05] tracking-tight text-ink sm:text-[32px]">
        Reserve your Halo Mirror.
      </h2>
      <p className="mt-3 text-[14px] text-muted">
        $50 refundable deposit holds your spot in the first batch. We charge the
        balance only when your unit ships. Cancel anytime.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3">
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
            Name
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 block w-full border border-rule bg-transparent px-3 py-3 text-[15px] tracking-tight text-ink placeholder:text-muted focus:border-ink focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.22em] text-muted">
            Email
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 block w-full border border-rule bg-transparent px-3 py-3 text-[15px] tracking-tight text-ink placeholder:text-muted focus:border-ink focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-5 border-t border-rule pt-4 text-[13px]">
        <Row label="Halo Mirror — Model 01" value="$1,200" />
        <Row label="Deposit today (refundable)" value="$50" />
        {credit > 0 ? (
          <Row
            label="Mask-owner credit applied at shipping"
            value={`−$${credit}`}
            accent
          />
        ) : null}
        <Row
          label="Balance on ship"
          value={`$${(1200 - 50 - credit).toLocaleString()}`}
          strong
        />
        {annualSkipped > 0 ? (
          <div className="mt-3 text-[12px] text-muted">
            Replacing roughly <span className="text-ink">{annualSkipped}</span>{" "}
            skipped doses a year.
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer text-[13px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={submitting || !name || !email}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-ember px-6 py-4 text-[13px] font-medium uppercase tracking-[0.18em] text-bone transition-all duration-200 hover:bg-emberDeep disabled:cursor-not-allowed disabled:bg-rule disabled:text-muted"
        >
          {submitting ? "Reserving..." : "Place $50 deposit"}
        </button>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-muted">
        Refundable in full any time before shipment. We will email you when
        production is finalized and confirm payment of the balance before
        charging.
      </p>
    </form>
  );
}

function Row({
  label,
  value,
  accent,
  strong,
}: {
  label: string;
  value: string;
  accent?: boolean;
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between py-1.5">
      <span
        className={`${accent ? "text-ember" : "text-muted"} text-[13px] tracking-tight`}
      >
        {label}
      </span>
      <span
        className={`${
          strong ? "font-display text-[18px] font-medium tracking-tight text-ink" : ""
        } ${accent ? "text-ember" : "text-ink"} text-[14px] tabular-nums`}
      >
        {value}
      </span>
    </div>
  );
}

function ConfirmStep({ email }: { email: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-ember">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path
            d="M4 11.5L9 16L18 6"
            stroke="#C8482B"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        </svg>
      </div>
      <h2 className="mt-5 font-display text-[28px] font-medium leading-tight tracking-tight text-ink">
        Your spot is held.
      </h2>
      <p className="mx-auto mt-3 max-w-[380px] text-[14px] text-muted">
        Confirmation sent to{" "}
        <span className="text-ink">{email || "your inbox"}</span>. We'll reach
        out within 7 days with your batch number and projected ship date. The
        $50 is fully refundable until your unit leaves the workshop.
      </p>
    </div>
  );
}
