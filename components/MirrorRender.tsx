type Props = {
  className?: string;
  intensity?: number;
};

export function MirrorRender({ className = "", intensity = 1 }: Props) {
  return (
    <svg
      viewBox="0 0 520 640"
      className={className}
      aria-hidden="true"
      role="presentation"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="halo-outer" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD9C8" stopOpacity="0" />
          <stop offset="55%" stopColor="#F09071" stopOpacity={0.0 * intensity} />
          <stop offset="78%" stopColor="#E25E3C" stopOpacity={0.55 * intensity} />
          <stop offset="90%" stopColor="#C8482B" stopOpacity={0.35 * intensity} />
          <stop offset="100%" stopColor="#C8482B" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="halo-ring" cx="50%" cy="50%" r="50%">
          <stop offset="78%" stopColor="#C8482B" stopOpacity="0" />
          <stop offset="86%" stopColor="#FF8B68" stopOpacity={0.9 * intensity} />
          <stop offset="92%" stopColor="#FF6A40" stopOpacity={1 * intensity} />
          <stop offset="96%" stopColor="#C8482B" stopOpacity={0.7 * intensity} />
          <stop offset="100%" stopColor="#161310" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glass" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#FAF3E8" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#E9DCC8" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#9A8B76" stopOpacity="0.45" />
        </radialGradient>
        <linearGradient id="rim" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#2A2420" />
          <stop offset="50%" stopColor="#1A1612" />
          <stop offset="100%" stopColor="#0E0B09" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* Ambient cast on background */}
      <ellipse
        cx="260"
        cy="320"
        rx="300"
        ry="340"
        fill="url(#halo-outer)"
        filter="url(#soft)"
        opacity="0.85"
      />

      {/* LED halo ring */}
      <ellipse
        cx="260"
        cy="320"
        rx="230"
        ry="290"
        fill="url(#halo-ring)"
      />

      {/* Outer dark rim */}
      <ellipse
        cx="260"
        cy="320"
        rx="206"
        ry="266"
        fill="url(#rim)"
      />

      {/* Inner glass */}
      <ellipse
        cx="260"
        cy="320"
        rx="196"
        ry="256"
        fill="url(#glass)"
      />

      {/* Subtle reflection highlight on glass */}
      <ellipse
        cx="210"
        cy="220"
        rx="78"
        ry="40"
        fill="#FFFFFF"
        opacity="0.35"
      />
      <ellipse
        cx="320"
        cy="470"
        rx="40"
        ry="18"
        fill="#FFFFFF"
        opacity="0.12"
      />

      {/* Touch sensor at bottom */}
      <circle cx="260" cy="560" r="7" fill="#0E0B09" />
      <circle cx="260" cy="560" r="3" fill="#FF6A40" opacity={0.85 * intensity} />
    </svg>
  );
}
