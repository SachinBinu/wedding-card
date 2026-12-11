import React from "react";

interface MotifProps {
  className?: string;
}

export function OrnamentalDivider({ className = "w-full max-w-xs mx-auto" }: MotifProps) {
  return (
    <div
      className={`flex items-center justify-center gap-2.5 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70" />
      <svg
        viewBox="0 0 36 16"
        className="w-8 h-3.5 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M18 1L23 8L18 15L13 8L18 1Z"
          fill="#B08D57"
          fillOpacity="0.25"
          stroke="#B08D57"
          strokeWidth="1"
        />
        <circle cx="5" cy="8" r="1.5" fill="#B08D57" fillOpacity="0.7" />
        <circle cx="31" cy="8" r="1.5" fill="#B08D57" fillOpacity="0.7" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70" />
    </div>
  );
}

export function KeralaNilavilakku({ className = "w-20 h-32" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Warm sacred flame aura */}
      <circle cx="60" cy="24" r="16" fill="#D99A9E" fillOpacity="0.18" />
      <circle cx="60" cy="24" r="10" fill="#B08D57" fillOpacity="0.22" />
      {/* Flame */}
      <path
        d="M60 10C55 18 54 25 60 32C66 25 65 18 60 10Z"
        fill="#C9A96E"
        stroke="#8F6E3C"
        strokeWidth="0.9"
      />
      <path
        d="M60 17C58 21 58 25 60 29C62 25 62 21 60 17Z"
        fill="#713C42"
        fillOpacity="0.75"
      />
      {/* Top Kalasham / finial */}
      <path
        d="M60 33L65 44H55L60 33Z"
        fill="#B08D57"
        fillOpacity="0.85"
      />
      {/* Oil bowl (Thattu) */}
      <path
        d="M34 56C38 66 82 66 86 56H34Z"
        fill="#B08D57"
        fillOpacity="0.25"
        stroke="#B08D57"
        strokeWidth="1.2"
      />
      <ellipse
        cx="60"
        cy="56"
        rx="26"
        ry="4"
        fill="#EFE6D5"
        stroke="#B08D57"
        strokeWidth="1.1"
      />
      {/* Wicks */}
      <path d="M35 55L29 51" stroke="#713C42" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M85 55L91 51" stroke="#713C42" strokeWidth="1.3" strokeLinecap="round" />
      {/* Decorative stem rings */}
      <rect x="55" y="64" width="10" height="4" rx="2" fill="#B08D57" />
      <path
        d="M57 68L54 102H66L63 68H57Z"
        fill="#B08D57"
        fillOpacity="0.3"
        stroke="#B08D57"
        strokeWidth="1.1"
      />
      <ellipse cx="60" cy="104" rx="11" ry="3" fill="#B08D57" fillOpacity="0.65" />
      <path
        d="M56 107L53 140H67L64 107H56Z"
        fill="#B08D57"
        fillOpacity="0.3"
        stroke="#B08D57"
        strokeWidth="1.1"
      />
      {/* Stepped base */}
      <path
        d="M42 140H78L84 150H36L42 140Z"
        fill="#B08D57"
        fillOpacity="0.35"
        stroke="#B08D57"
        strokeWidth="1.2"
      />
      <path
        d="M32 150H88L92 158H28L32 150Z"
        fill="#B08D57"
        fillOpacity="0.5"
        stroke="#B08D57"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function TempleArchSilhouette({ className = "w-full h-16" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 320 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M0 62H40C68 62 84 44 108 28C128 15 144 6 160 2C176 6 192 15 212 28C236 44 252 62 280 62H320"
        stroke="#B08D57"
        strokeWidth="1.2"
        strokeOpacity="0.7"
      />
      <path
        d="M24 62H54C78 62 94 48 116 34C133 23 147 15 160 12C173 15 187 23 204 34C226 48 242 62 266 62H296"
        stroke="#B08D57"
        strokeWidth="0.75"
        strokeOpacity="0.4"
      />
      <circle cx="160" cy="7" r="2.5" fill="#B08D57" fillOpacity="0.75" />
    </svg>
  );
}

export function MandalaCrest({ className = "w-14 h-14" }: MotifProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="40"
        cy="40"
        r="34"
        stroke="#B08D57"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeDasharray="2 3"
      />
      <circle
        cx="40"
        cy="40"
        r="27"
        stroke="#B08D57"
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
      {/* 8-petal sacred lotus mandala */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M40 16C36 24 36 31 40 36C44 31 44 24 40 16Z"
          fill="#D99A9E"
          fillOpacity="0.45"
          stroke="#B08D57"
          strokeWidth="0.8"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      <circle cx="40" cy="40" r="6" fill="#713C42" fillOpacity="0.85" />
      <circle cx="40" cy="40" r="2.5" fill="#F8F4EB" />
    </svg>
  );
}
