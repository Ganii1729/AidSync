import React from "react";

const Logo = ({ className = "" }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="aidsyncGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>
        {/* Rounded shield/badge background */}
        <rect width="40" height="40" rx="10" fill="url(#aidsyncGrad)" />
        {/* Two connected nodes symbolizing care & sync */}
        <circle cx="14" cy="15" r="3.2" fill="#FFFFFF" />
        <circle cx="26" cy="15" r="3.2" fill="#FDE68A" />
        {/* Uplifting synchronized arc */}
        <path
          d="M11 26C13.5 21.5 17 20 20 20C23 20 26.5 21.5 29 26"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M16 29C17.5 27 18.8 26.2 20 26.2C21.2 26.2 22.5 27 24 29"
          stroke="#FDE68A"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight text-slate-900">
          Aid<span className="text-blue-600">Sync</span>
        </span>
        <span className="text-[10px] font-medium tracking-wider uppercase text-teal-600">
          Care &amp; Learning
        </span>
      </div>
    </div>
  );
};

export default Logo;