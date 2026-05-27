import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const ROUTINE_STEPS = ["Cleanse", "Serum", "Moisturize", "SPF"];

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();

  // Phases: 0-60 left pain, 30-120 right wins, 120-180 unify message
  const rightReveal = spring({
    frame: frame - 38,
    fps,
    config: { damping: 200, stiffness: 80, mass: 0.6 },
  });

  const headlineReveal = spring({
    frame: frame - 120,
    fps,
    config: { damping: 200, stiffness: 90, mass: 0.7 },
  });

  // Pulse for the LED ring on the right
  const pulse = 0.78 + 0.22 * Math.sin((frame / fps) * Math.PI * 1.4);

  // Calendar dots — left side, mostly missed
  const calendarFrames = 14;
  const calendarProgress = Math.min(1, Math.max(0, (frame - 12) / 36));

  // Right routine steps cycle
  const stepCycleLen = 30;
  const activeStep =
    Math.floor(Math.max(0, frame - 50) / stepCycleLen) % ROUTINE_STEPS.length;

  // Final hold fade for clean loop
  const exitFade = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F2ECE3",
        fontFamily:
          "'Inter Tight', Inter, system-ui, -apple-system, sans-serif",
        color: "#161310",
        opacity: exitFade,
      }}
    >
      {/* Top hairline label */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 48,
          fontSize: 14,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "#6B6357",
        }}
      >
        Same dose, two routines
      </div>

      {/* Split layout */}
      <AbsoluteFill style={{ padding: "92px 48px 140px 48px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1px 1fr",
            gap: 0,
            height: "100%",
          }}
        >
          {/* LEFT — Dedicated session */}
          <div
            style={{
              position: "relative",
              padding: "16px 48px 16px 16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 13,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#6B6357",
                }}
              >
                Dedicated session
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 42,
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                Sit. Strap on the mask.
                <br />
                Wait <span style={{ fontStyle: "italic" }}>ten minutes</span>.
              </div>
            </div>

            {/* Mask silhouette */}
            <MaskSilhouette frame={frame} />

            {/* Calendar of skipped days */}
            <div>
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#6B6357",
                  marginBottom: 12,
                }}
              >
                Last two weeks
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${calendarFrames}, 1fr)`,
                  gap: 6,
                }}
              >
                {Array.from({ length: calendarFrames }).map((_, i) => {
                  const appearAt = i / calendarFrames;
                  const visible = calendarProgress > appearAt ? 1 : 0;
                  // Pattern: mostly missed, occasional used
                  const used = i === 2 || i === 7 || i === 11;
                  return (
                    <div
                      key={i}
                      style={{
                        height: 22,
                        background: used ? "#161310" : "transparent",
                        border: used
                          ? "1px solid #161310"
                          : "1px solid #D8CFC0",
                        opacity: visible,
                        transition: "opacity 0.3s",
                        position: "relative",
                      }}
                    >
                      {!used && visible ? (
                        <svg
                          width="100%"
                          height="100%"
                          viewBox="0 0 22 22"
                          preserveAspectRatio="none"
                        >
                          <line
                            x1="4"
                            y1="4"
                            x2="18"
                            y2="18"
                            stroke="#A23A20"
                            strokeWidth="1.4"
                          />
                          <line
                            x1="18"
                            y1="4"
                            x2="4"
                            y2="18"
                            stroke="#A23A20"
                            strokeWidth="1.4"
                          />
                        </svg>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 16,
                  color: "#161310",
                }}
              >
                <span style={{ color: "#A23A20", fontWeight: 500 }}>11</span>{" "}
                <span style={{ color: "#6B6357" }}>skipped</span> ·{" "}
                <span style={{ color: "#6B6357" }}>3 worn</span>
              </div>
            </div>
          </div>

          {/* Vertical divider */}
          <div
            style={{
              backgroundColor: "#D8CFC0",
              width: 1,
              height: "100%",
              opacity: rightReveal,
            }}
          />

          {/* RIGHT — Morning routine */}
          <div
            style={{
              position: "relative",
              padding: "16px 16px 16px 48px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: rightReveal,
              transform: `translateX(${(1 - rightReveal) * 24}px)`,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 13,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#6B6357",
                }}
              >
                Morning routine
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 42,
                  fontWeight: 500,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.05,
                }}
              >
                Brush, wash,
                <br />
                moisturize. The dose
                <br />
                <span style={{ fontStyle: "italic" }}>runs anyway.</span>
              </div>
            </div>

            {/* Glowing mirror */}
            <GlowingMirror pulse={pulse} reveal={rightReveal} />

            {/* Active routine steps */}
            <div>
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#6B6357",
                  marginBottom: 12,
                }}
              >
                Five minutes you already spend
              </div>
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                {ROUTINE_STEPS.map((step, i) => {
                  const isActive = i === activeStep && frame > 50;
                  const isDone = i < activeStep && frame > 50;
                  return (
                    <div
                      key={step}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontSize: 17,
                        color: isActive
                          ? "#161310"
                          : isDone
                          ? "#6B6357"
                          : "#6B6357",
                        fontWeight: isActive ? 500 : 400,
                        transition: "all 0.2s",
                      }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          background: isActive
                            ? "#C8482B"
                            : isDone
                            ? "#161310"
                            : "transparent",
                          border: !isActive && !isDone ? "1px solid #6B6357" : "none",
                          boxShadow: isActive
                            ? "0 0 0 4px rgba(200, 72, 43, 0.18)"
                            : "none",
                        }}
                      />
                      {step}
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 16,
                  color: "#161310",
                }}
              >
                <span style={{ color: "#C8482B", fontWeight: 500 }}>14</span>{" "}
                <span style={{ color: "#6B6357" }}>worn · 0 skipped</span>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Bottom unified message */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "0 48px 36px 48px",
          opacity: headlineReveal,
          transform: `translateY(${(1 - headlineReveal) * 12}px)`,
        }}
      >
        <div
          style={{
            height: 1,
            background: "#D8CFC0",
            marginBottom: 22,
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1,
            }}
          >
            Same dose.{" "}
            <span style={{ color: "#C8482B", fontStyle: "italic" }}>
              Zero extra minutes.
            </span>
          </div>
          <div
            style={{
              fontSize: 13,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#6B6357",
            }}
          >
            660nm + 850nm · Halo Mirror
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

function MaskSilhouette({ frame }: { frame: number }) {
  const pulseDim = 0.55 + 0.1 * Math.sin((frame / 30) * Math.PI);
  return (
    <div
      style={{
        position: "relative",
        margin: "0 auto",
        width: 280,
        height: 220,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg viewBox="0 0 280 220" width="100%" height="100%">
        {/* Chair indication */}
        <rect x="50" y="190" width="180" height="3" fill="#D8CFC0" />
        {/* Head/face silhouette */}
        <ellipse
          cx="140"
          cy="110"
          rx="62"
          ry="78"
          fill="#161310"
          opacity="0.85"
        />
        {/* Mask overlay */}
        <path
          d="M 88 90 Q 140 76 192 90 L 198 150 Q 140 168 82 150 Z"
          fill="#A23A20"
          opacity={pulseDim}
        />
        <path
          d="M 88 90 Q 140 76 192 90 L 198 150 Q 140 168 82 150 Z"
          fill="none"
          stroke="#161310"
          strokeWidth="1"
        />
        {/* Strap */}
        <path
          d="M 88 110 Q 60 110 60 130"
          fill="none"
          stroke="#161310"
          strokeWidth="1.5"
        />
        <path
          d="M 192 110 Q 220 110 220 130"
          fill="none"
          stroke="#161310"
          strokeWidth="1.5"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          bottom: -6,
          fontSize: 11,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#6B6357",
        }}
      >
        10:00 minutes
      </div>
    </div>
  );
}

function GlowingMirror({
  pulse,
  reveal,
}: {
  pulse: number;
  reveal: number;
}) {
  return (
    <div
      style={{
        position: "relative",
        margin: "0 auto",
        width: 280,
        height: 220,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg viewBox="0 0 280 220" width="100%" height="100%">
        <defs>
          <radialGradient id="d-halo" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="#C8482B" stopOpacity="0" />
            <stop
              offset="80%"
              stopColor="#FF8B68"
              stopOpacity={0.85 * pulse * reveal}
            />
            <stop
              offset="94%"
              stopColor="#FF6A40"
              stopOpacity={0.75 * pulse * reveal}
            />
            <stop offset="100%" stopColor="#C8482B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="d-glass" cx="42%" cy="38%" r="65%">
            <stop offset="0%" stopColor="#FAF3E8" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#E9DCC8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#9A8B76" stopOpacity="0.4" />
          </radialGradient>
        </defs>
        {/* Counter/vanity surface */}
        <rect x="40" y="186" width="200" height="3" fill="#D8CFC0" />
        {/* halo */}
        <ellipse cx="140" cy="108" rx="118" ry="86" fill="url(#d-halo)" />
        {/* outer rim */}
        <ellipse cx="140" cy="108" rx="84" ry="74" fill="#161310" />
        {/* glass */}
        <ellipse cx="140" cy="108" rx="78" ry="68" fill="url(#d-glass)" />
        {/* highlight */}
        <ellipse cx="120" cy="86" rx="22" ry="12" fill="#FFFFFF" opacity="0.3" />
      </svg>
      <div
        style={{
          position: "absolute",
          bottom: -6,
          fontSize: 11,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#6B6357",
        }}
      >
        5:00 minutes
      </div>
    </div>
  );
}
