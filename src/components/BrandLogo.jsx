import { useId } from "react";

/**
 * Refined vector edition of the original Self-Planning mark:
 * cobalt tile, winding waypoint route climbing to a coral destination flag,
 * and twin four-point stars — redrawn with crisp high-contrast strokes for dark UI.
 */
export default function BrandLogo({ compact = false }) {
    const uid = useId();
    const bgId = `${uid}-bg`;
    const coralId = `${uid}-coral`;

    return (
        <span className="inline-flex items-center gap-2.5 select-none">
            <svg
                viewBox="0 0 40 40"
                fill="none"
                aria-hidden="true"
                className="h-9 w-9 shrink-0 rounded-[9px] shadow-(--shadow-sm)"
            >
                <defs>
                    <linearGradient id={bgId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#2B6FF7" />
                        <stop offset="100%" stopColor="#174AD0" />
                    </linearGradient>
                    <linearGradient id={coralId} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FF9673" />
                        <stop offset="100%" stopColor="#F26844" />
                    </linearGradient>
                </defs>

                {/* Cobalt rounded badge + crisp top rim light */}
                <rect width="40" height="40" rx="9.5" fill={`url(#${bgId})`} />
                <rect
                    x="0.75"
                    y="0.75"
                    width="38.5"
                    height="38.5"
                    rx="8.75"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1.2"
                />

                {/* Twin four-point coral stars (upper-left, honoring original logo) */}
                <path
                    d="M12.2 6.8 L13.5 11.4 L18.1 12.7 L13.5 14 L12.2 18.6 L10.9 14 L6.3 12.7 L10.9 11.4 Z"
                    fill={`url(#${coralId})`}
                />
                <path
                    d="M19.8 4.4 L20.55 7.05 L23.2 7.8 L20.55 8.55 L19.8 11.2 L19.05 8.55 L16.4 7.8 L19.05 7.05 Z"
                    fill="#FFB192"
                />

                {/* Winding waypoint journey path climbing from bottom-left to flag */}
                <path
                    d="M9.5 33.2 L9.5 25.4 L24.5 29.2 L18.2 19.6 L28.6 15.8"
                    stroke="rgba(255,255,255,0.92)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Waypoint nodes */}
                <circle cx="9.5" cy="33.2" r="2.7" fill="#FFFFFF" stroke="#184BD1" strokeWidth="1.2" />
                <circle cx="9.5" cy="25.4" r="2.1" fill="#DCEBFF" stroke="#184BD1" strokeWidth="1.1" />
                <circle cx="24.5" cy="29.2" r="2.1" fill="#DCEBFF" stroke="#184BD1" strokeWidth="1.1" />
                <circle cx="18.2" cy="19.6" r="2.1" fill="#DCEBFF" stroke="#184BD1" strokeWidth="1.1" />

                {/* Destination base + coral flag (upper-right) */}
                <ellipse cx="29.2" cy="15.8" rx="3.1" ry="1.45" fill="#FF8C69" />
                <path
                    d="M29.2 15.6 V7.4"
                    stroke="#FFFFFF"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                />
                <path
                    d="M29.2 7.6 C31.3 6.8, 33.1 8.5, 35.1 7.7 V12.5 C33.1 13.3, 31.3 11.6, 29.2 12.4 Z"
                    fill={`url(#${coralId})`}
                />
            </svg>

            {!compact && (
                <span className="text-[16px] font-bold tracking-[-0.025em] text-(--color-text-primary)">
                    Self-Planning
                </span>
            )}
        </span>
    );
}
