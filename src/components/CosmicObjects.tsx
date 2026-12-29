import { motion } from 'framer-motion';

export function CosmicObjects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {/* 1. Ringed Ice-Blue Planet (Top Left) */}
      <motion.div
        animate={{
          y: [0, -14, 0],
          rotate: [0, 2, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-10 -left-16 h-48 w-48 opacity-45 sm:top-16 sm:left-6 sm:h-64 sm:w-64 sm:opacity-55 lg:left-14 lg:h-72 lg:w-72"
      >
        <svg viewBox="0 0 260 260" fill="none" className="h-full w-full">
          <defs>
            <radialGradient id="ringedPlanetBody" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#6fa0ff" />
              <stop offset="38%" stopColor="#2c67ed" />
              <stop offset="78%" stopColor="#0a1633" />
              <stop offset="100%" stopColor="#03050b" />
            </radialGradient>
            <linearGradient id="planetRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6fa0ff" stopOpacity="0.05" />
              <stop offset="30%" stopColor="#6fa0ff" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#2c67ed" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#2c67ed" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Back half of ring */}
          <ellipse
            cx="130"
            cy="130"
            rx="112"
            ry="28"
            transform="rotate(-22 130 130)"
            stroke="url(#planetRing)"
            strokeWidth="10"
            opacity="0.55"
          />

          {/* Planet sphere */}
          <circle cx="130" cy="130" r="62" fill="url(#ringedPlanetBody)" />

          {/* Atmospheric rim glow */}
          <circle
            cx="130"
            cy="130"
            r="62"
            stroke="#6fa0ff"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />

          {/* Front half of ring (clipped to bottom half) */}
          <path
            d="M 27 171 A 112 28 -22 0 0 233 89"
            stroke="url(#planetRing)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 38 166 A 98 22 -22 0 0 222 94"
            stroke="#9cc0ff"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* 2. Cratered Moon / Exoplanet (Mid-Right) */}
      <motion.div
        animate={{
          y: [0, 12, 0],
          x: [0, -6, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[54%] -right-12 h-36 w-36 opacity-35 sm:right-8 sm:h-44 sm:w-44 sm:opacity-45"
      >
        <svg viewBox="0 0 180 180" fill="none" className="h-full w-full">
          <defs>
            <radialGradient id="moonGrad" cx="30%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="42%" stopColor="#334155" />
              <stop offset="80%" stopColor="#0b1224" />
              <stop offset="100%" stopColor="#030408" />
            </radialGradient>
          </defs>
          <circle cx="90" cy="90" r="72" fill="url(#moonGrad)" />
          <circle cx="90" cy="90" r="72" stroke="#2c67ed" strokeOpacity="0.25" strokeWidth="1.5" />
          {/* Subtle craters */}
          <circle cx="64" cy="68" r="12" fill="#0f172a" fillOpacity="0.35" />
          <circle cx="108" cy="58" r="7" fill="#0f172a" fillOpacity="0.3" />
          <circle cx="88" cy="112" r="15" fill="#0f172a" fillOpacity="0.4" />
          <circle cx="54" cy="102" r="6" fill="#0f172a" fillOpacity="0.3" />
        </svg>
      </motion.div>

      {/* 3. Distant Cobalt Gas Giant (Bottom Left) */}
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-20 -left-20 h-64 w-64 opacity-30 sm:h-80 sm:w-80"
      >
        <svg viewBox="0 0 240 240" fill="none" className="h-full w-full">
          <defs>
            <radialGradient id="gasGiantGrad" cx="72%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#4b83ff" />
              <stop offset="45%" stopColor="#1b3f96" />
              <stop offset="85%" stopColor="#070d1f" />
              <stop offset="100%" stopColor="#030408" />
            </radialGradient>
          </defs>
          <circle cx="120" cy="120" r="105" fill="url(#gasGiantGrad)" />
          <path
            d="M 28 95 Q 120 112 212 95"
            stroke="#6fa0ff"
            strokeOpacity="0.16"
            strokeWidth="6"
            fill="none"
          />
          <path
            d="M 22 135 Q 120 150 218 135"
            stroke="#2c67ed"
            strokeOpacity="0.2"
            strokeWidth="8"
            fill="none"
          />
        </svg>
      </motion.div>

      {/* 4. Floating Astronaut (Top Right Cosmic Space) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: 0.72,
          y: [0, -18, 0],
          rotate: [-2, 3, -2],
        }}
        transition={{
          opacity: { duration: 1.2 },
          y: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-24 right-2 hidden h-44 w-44 sm:block md:top-28 md:right-8 md:h-56 md:w-56 lg:right-16 lg:h-64 lg:w-64"
      >
        {/* Soft blue aura behind astronaut */}
        <div
          className="absolute inset-4 rounded-full blur-2xl"
          style={{
            background: 'radial-gradient(circle, rgba(44,103,237,0.28) 0%, transparent 70%)',
          }}
        />

        <svg viewBox="0 0 240 240" fill="none" className="relative h-full w-full drop-shadow-[0_0_20px_rgba(44,103,237,0.35)]">
          <defs>
            <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="60%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
            <linearGradient id="visorGrad" x1="20%" y1="15%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#2c67ed" />
              <stop offset="45%" stopColor="#0f2354" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          {/* Floating safety tether */}
          <path
            d="M 162 152 Q 202 180 228 164"
            stroke="#2c67ed"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* Life-support backpack */}
          <rect
            x="66"
            y="84"
            width="38"
            height="64"
            rx="12"
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="2"
          />
          {/* Backpack blue status light */}
          <circle cx="76" cy="98" r="3" fill="#2c67ed" />

          {/* Left Arm (raised slightly) */}
          <path
            d="M 88 102 C 62 98 52 78 58 64"
            stroke="url(#suitGrad)"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <circle cx="58" cy="62" r="9" fill="#334155" stroke="#64748b" strokeWidth="1.5" />

          {/* Right Arm (reaching out) */}
          <path
            d="M 142 104 C 166 108 178 122 186 112"
            stroke="url(#suitGrad)"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <circle cx="188" cy="110" r="9" fill="#334155" stroke="#64748b" strokeWidth="1.5" />

          {/* Left Leg */}
          <path
            d="M 102 154 C 96 178 82 192 86 206"
            stroke="url(#suitGrad)"
            strokeWidth="20"
            strokeLinecap="round"
          />
          <ellipse cx="85" cy="210" rx="13" ry="8" transform="rotate(-12 85 210)" fill="#1e293b" />

          {/* Right Leg */}
          <path
            d="M 130 154 C 140 176 156 184 152 200"
            stroke="url(#suitGrad)"
            strokeWidth="20"
            strokeLinecap="round"
          />
          <ellipse cx="152" cy="204" rx="13" ry="8" transform="rotate(14 152 204)" fill="#1e293b" />

          {/* Torso */}
          <rect
            x="84"
            y="90"
            width="64"
            height="70"
            rx="24"
            fill="url(#suitGrad)"
          />
          {/* Chest control module */}
          <rect
            x="100"
            y="108"
            width="32"
            height="22"
            rx="6"
            fill="#0f172a"
            stroke="#2c67ed"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <circle cx="109" cy="119" r="3" fill="#2c67ed" />
          <rect x="116" y="116" width="10" height="2.5" rx="1" fill="#6fa0ff" />
          <rect x="116" y="121" width="7" height="2.5" rx="1" fill="#475569" />

          {/* Helmet */}
          <circle cx="116" cy="64" r="32" fill="url(#suitGrad)" />
          {/* Visor */}
          <rect
            x="93"
            y="45"
            width="46"
            height="34"
            rx="16"
            fill="url(#visorGrad)"
            stroke="#6fa0ff"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          {/* Visor specular glint */}
          <path
            d="M 103 54 Q 112 49 124 52"
            stroke="#93c5fd"
            strokeOpacity="0.7"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
