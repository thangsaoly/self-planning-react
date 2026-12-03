import { useState } from "react";

const DESTINATIONS = {
    siemReap: {
        id: "siemReap",
        name: "Siem Reap",
        code: "SR",
        coords: "13.41° N, 103.86° E",
        caption: "Siem Reap · 05:40",
        image: "/img/hero-siem-reap.jpg",
        alt: "Angkor Wat stone towers silhouetted against an amber sunrise framed by sugar palms",
        days: "3 days",
        summary: "Angkor sunrise, Bayon loop & Kandal Village",
    },
    kampot: {
        id: "kampot",
        name: "Kampot",
        code: "KP",
        coords: "10.61° N, 104.18° E",
        caption: "Kampot · 17:55",
        image: "/img/hero-kampot.jpg",
        alt: "Wooden riverside pier in Kampot bathed in warm golden sunset light",
        days: "2 days",
        summary: "Riverfront sunset, pepper farm & Bokor ridge",
    },
};

export default function HeroTripCollage() {
    const [active, setActive] = useState("siemReap");
    const current = DESTINATIONS[active];
    const isSiemReapFront = active === "siemReap";

    return (
        <div
            className="relative mx-auto w-full max-w-[520px] select-none py-6 sm:py-8"
            aria-label="Interactive travel photo stack: Siem Reap and Kampot"
        >
            {/* Architectural cartographic frame behind the prints */}
            <svg
                aria-hidden="true"
                viewBox="0 0 520 500"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
            >
                {/* Subtle archival map grid */}
                <defs>
                    <pattern id="map-grid" width="44" height="44" patternUnits="userSpaceOnUse">
                        <path
                            d="M 44 0 L 0 0 0 44"
                            fill="none"
                            stroke="rgba(243, 241, 236, 0.045)"
                            strokeWidth="1"
                        />
                    </pattern>
                    <radialGradient id="grid-mask-grad" cx="50%" cy="50%" r="50%">
                        <stop offset="55%" stopColor="white" stopOpacity="1" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </radialGradient>
                    <mask id="grid-fade">
                        <rect width="520" height="500" fill="url(#grid-mask-grad)" />
                    </mask>
                </defs>

                <rect width="520" height="500" fill="url(#map-grid)" mask="url(#grid-fade)" />

                {/* Fine compass arc framing the photo stack */}
                <circle
                    cx="268"
                    cy="248"
                    r="198"
                    stroke="rgba(243, 241, 236, 0.08)"
                    strokeWidth="1"
                    strokeDasharray="3 7"
                />

                {/* Dashed travel route arc linking Siem Reap (top-left) to Kampot (bottom-right) */}
                <path
                    d="M 76 116 C 145 34, 385 38, 456 154 C 494 218, 488 338, 434 402"
                    stroke="rgba(255, 116, 72, 0.55)"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                    strokeLinecap="round"
                />

                {/* Route origin node (SR) */}
                <circle
                    cx="76"
                    cy="116"
                    r="4.2"
                    fill={isSiemReapFront ? "#FF7448" : "rgba(255, 116, 72, 0.35)"}
                />
                <circle
                    cx="76"
                    cy="116"
                    r="9.5"
                    stroke={isSiemReapFront ? "rgba(255, 116, 72, 0.55)" : "rgba(255, 116, 72, 0.16)"}
                    strokeWidth="1.2"
                />

                {/* Route destination node (KP) */}
                <circle
                    cx="434"
                    cy="402"
                    r="4.2"
                    fill={!isSiemReapFront ? "#FF7448" : "rgba(255, 116, 72, 0.35)"}
                />
                <circle
                    cx="434"
                    cy="402"
                    r="9.5"
                    stroke={!isSiemReapFront ? "rgba(255, 116, 72, 0.55)" : "rgba(255, 116, 72, 0.16)"}
                    strokeWidth="1.2"
                />
            </svg>

            {/* Quiet coordinate stamps anchored on the map frame */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 hidden sm:flex items-center gap-2 rounded-full border border-(--color-border-primary) bg-(--color-bg-secondary)/90 px-3 py-1 text-[11px] font-medium tracking-wide text-(--color-text-secondary) backdrop-blur-sm tabular-nums"
            >
                <span className="h-1.5 w-1.5 rounded-full bg-(--color-text-accent)" />
                <span>{current.code}</span>
                <span className="text-(--color-text-muted)">·</span>
                <span className="text-(--color-text-muted)">{current.coords}</span>
            </div>

            {/* Interactive photo print stack */}
            <div className="relative mx-auto h-[400px] sm:h-[448px] w-full max-w-[460px]">
                {/* Print 1: Siem Reap (left) */}
                <button
                    type="button"
                    onClick={() => setActive("siemReap")}
                    aria-pressed={isSiemReapFront}
                    aria-label="Bring Siem Reap photo to front"
                    className={`group absolute left-3 sm:left-5 top-5 w-[215px] sm:w-[252px] rounded-[4px] bg-[#F5F1E8] p-2.5 pb-9 sm:p-3 sm:pb-10 text-left shadow-[0_24px_48px_-14px_rgba(0,0,0,0.82),0_4px_12px_rgba(0,0,0,0.45)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-offset-4 ${
                        isSiemReapFront
                            ? "z-20 -rotate-[4deg] scale-100 translate-y-0"
                            : "z-10 -rotate-[8deg] scale-[0.94] translate-y-2 brightness-[0.86] hover:-translate-y-0.5 hover:brightness-95"
                    }`}
                >
                    {/* Translucent paper tape strip */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 -rotate-2 rounded-[1px] bg-[#E3D5B6]/70 shadow-xs backdrop-blur-[1px]"
                    />
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#1E1C1A]">
                        <img
                            src={DESTINATIONS.siemReap.image}
                            alt={DESTINATIONS.siemReap.alt}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                    </div>
                    <span className="mt-2.5 flex items-center justify-between text-[11px] font-semibold tracking-tight text-[#3E3932] tabular-nums">
                        <span>{DESTINATIONS.siemReap.caption}</span>
                        <span className="text-[10px] font-medium text-[#7C7468]">35mm</span>
                    </span>
                </button>

                {/* Print 2: Kampot (right) */}
                <button
                    type="button"
                    onClick={() => setActive("kampot")}
                    aria-pressed={!isSiemReapFront}
                    aria-label="Bring Kampot photo to front"
                    className={`group absolute right-2 sm:right-4 top-12 sm:top-14 w-[215px] sm:w-[252px] rounded-[4px] bg-[#F5F1E8] p-2.5 pb-9 sm:p-3 sm:pb-10 text-left shadow-[0_24px_48px_-14px_rgba(0,0,0,0.82),0_4px_12px_rgba(0,0,0,0.45)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-offset-4 ${
                        !isSiemReapFront
                            ? "z-20 rotate-[3.5deg] scale-100 translate-y-0"
                            : "z-10 rotate-[7deg] scale-[0.94] translate-y-2 brightness-[0.86] hover:-translate-y-0.5 hover:brightness-95"
                    }`}
                >
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3 right-8 h-6 w-14 rotate-6 rounded-[1px] bg-[#E3D5B6]/70 shadow-xs backdrop-blur-[1px]"
                    />
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#1E1C1A]">
                        <img
                            src={DESTINATIONS.kampot.image}
                            alt={DESTINATIONS.kampot.alt}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                    </div>
                    <span className="mt-2.5 flex items-center justify-between text-[11px] font-semibold tracking-tight text-[#3E3932] tabular-nums">
                        <span>{DESTINATIONS.kampot.caption}</span>
                        <span className="text-[10px] font-medium text-[#7C7468]">35mm</span>
                    </span>
                </button>

                {/* Pinned handwritten journal note slip (honors "Siem Reap or Kampot") */}
                <div className="absolute -bottom-2 left-1 sm:left-2 z-30 w-[248px] sm:w-[274px] -rotate-[2deg] rounded-xl border border-[#D8CFBE] bg-[#F8F4EB] p-4 text-[#1E1C19] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.78)]">
                    {/* Subtle notebook binding perforations along top edge */}
                    <div aria-hidden="true" className="mb-2 flex items-center gap-2.5 px-0.5">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <span
                                key={i}
                                className="h-1.5 w-2.5 rounded-[2px] bg-[#141413]/20"
                            />
                        ))}
                    </div>

                    <p
                        className="text-[26px] leading-none font-bold text-[#D9532F]"
                        style={{ fontFamily: "'Caveat', cursive" }}
                    >
                        Siem Reap or Kampot?
                    </p>

                    <div className="mt-3 flex items-center gap-1.5">
                        {Object.values(DESTINATIONS).map((dest) => {
                            const selected = active === dest.id;
                            return (
                                <button
                                    key={dest.id}
                                    type="button"
                                    onClick={() => setActive(dest.id)}
                                    className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                                        selected
                                            ? "bg-[#1C1B19] text-[#F5F1E8]"
                                            : "bg-[#EAE3D3] text-[#5B5449] hover:bg-[#DFD6C2]"
                                    }`}
                                >
                                    {dest.name}
                                </button>
                            );
                        })}
                        <span className="ml-auto text-[11px] font-semibold text-[#6F675B] tabular-nums">
                            {current.days}
                        </span>
                    </div>

                    <p
                        key={current.id}
                        className="mt-2 text-xs leading-snug text-[#4B453C] animate-tab-in"
                    >
                        {current.summary}
                    </p>
                </div>
            </div>
        </div>
    );
}
