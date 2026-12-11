import React from "react";

interface LotusProps {
  className?: string;
}

export function LotusCorner({
  className = "",
  position = "top-left",
}: LotusProps & {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const transforms: Record<string, string> = {
    "top-left": "",
    "top-right": "scale(-1, 1)",
    "bottom-left": "scale(1, -1)",
    "bottom-right": "scale(-1, -1)",
  };

  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={{ transform: transforms[position] }}
    >
      {/* Gold corner filigree */}
      <path
        d="M8 108C8 56 38 18 108 8"
        stroke="#B08D57"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M14 122C14 68 48 26 122 14"
        stroke="#B08D57"
        strokeWidth="0.75"
        strokeOpacity="0.35"
        strokeDasharray="3 3"
      />
      {/* Delicate gold leaves */}
      <path
        d="M18 76C26 68 35 66 42 70C34 76 26 78 18 76Z"
        fill="#B08D57"
        fillOpacity="0.22"
        stroke="#B08D57"
        strokeWidth="0.8"
      />
      <path
        d="M74 18C66 26 64 35 68 42C74 34 76 26 74 18Z"
        fill="#B08D57"
        fillOpacity="0.22"
        stroke="#B08D57"
        strokeWidth="0.8"
      />
      {/* Corner Lotus Blossom */}
      <g transform="translate(22, 22) rotate(-45 20 20)">
        {/* Outer petals */}
        <path
          d="M20 4C14 14 13 24 20 34C27 24 26 14 20 4Z"
          fill="#E8B8BB"
          stroke="#B08D57"
          strokeWidth="0.8"
        />
        <path
          d="M20 34C10 28 5 18 7 10C13 15 17 24 20 34Z"
          fill="#D99A9E"
          fillOpacity="0.85"
          stroke="#B08D57"
          strokeWidth="0.8"
        />
        <path
          d="M20 34C30 28 35 18 33 10C27 15 23 24 20 34Z"
          fill="#D99A9E"
          fillOpacity="0.85"
          stroke="#B08D57"
          strokeWidth="0.8"
        />
        {/* Side petals */}
        <path
          d="M20 34C8 33 2 26 2 18C8 21 15 27 20 34Z"
          fill="#E8B8BB"
          fillOpacity="0.75"
          stroke="#B08D57"
          strokeWidth="0.75"
        />
        <path
          d="M20 34C32 33 38 26 38 18C32 21 25 27 20 34Z"
          fill="#E8B8BB"
          fillOpacity="0.75"
          stroke="#B08D57"
          strokeWidth="0.75"
        />
        {/* Gold base */}
        <circle cx="20" cy="35" r="2.2" fill="#B08D57" />
      </g>
    </svg>
  );
}

export function LotusBlossom({ className = "w-20 h-14" }: LotusProps) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Water ripples */}
      <path
        d="M22 68C42 73 78 73 98 68"
        stroke="#B08D57"
        strokeWidth="0.9"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      <path
        d="M36 74C50 77 70 77 84 74"
        stroke="#B08D57"
        strokeWidth="0.75"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />
      {/* Leftmost & rightmost petals */}
      <path
        d="M60 62C36 62 18 48 16 32C28 36 45 47 60 62Z"
        fill="#E8B8BB"
        fillOpacity="0.8"
        stroke="#B08D57"
        strokeWidth="0.9"
      />
      <path
        d="M60 62C84 62 102 48 104 32C92 36 75 47 60 62Z"
        fill="#E8B8BB"
        fillOpacity="0.8"
        stroke="#B08D57"
        strokeWidth="0.9"
      />
      {/* Inner side petals */}
      <path
        d="M60 62C41 55 30 37 32 19C44 27 53 43 60 62Z"
        fill="#D99A9E"
        fillOpacity="0.9"
        stroke="#B08D57"
        strokeWidth="0.9"
      />
      <path
        d="M60 62C79 55 90 37 88 19C76 27 67 43 60 62Z"
        fill="#D99A9E"
        fillOpacity="0.9"
        stroke="#B08D57"
        strokeWidth="0.9"
      />
      {/* Center petal */}
      <path
        d="M60 8C48 24 47 44 60 62C73 44 72 24 60 8Z"
        fill="#E8B8BB"
        stroke="#B08D57"
        strokeWidth="1"
      />
      {/* Subtle petal veins */}
      <path
        d="M60 16V58"
        stroke="#B08D57"
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      {/* Gold calyx */}
      <path
        d="M49 62C54 66 66 66 71 62"
        stroke="#B08D57"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LotusDivider({ className = "w-full max-w-xs mx-auto" }: LotusProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/60 to-gold" />
      <LotusBlossom className="w-12 h-8 shrink-0" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/60 to-gold" />
    </div>
  );
}

export function FloatingPetal({ className = "w-5 h-5" }: LotusProps) {
  return (
    <svg
      viewBox="0 0 24 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2C6 10 4 20 12 29C20 20 18 10 12 2Z"
        fill="#D99A9E"
        fillOpacity="0.55"
        stroke="#B08D57"
        strokeWidth="0.6"
        strokeOpacity="0.5"
      />
    </svg>
  );
}
