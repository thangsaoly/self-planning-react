import { FALLBACK_TRIP_IMAGE, getTravelTypeMeta } from "../../utils/travelTypes";

const dayFormatter = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" });

const parseDate = (value) => {
    if (!value) return null;
    const ms = Date.parse(value);
    return Number.isNaN(ms) ? null : ms;
};

export default function TripCard({ trip, onClick, sectionType, onDragStart }) {
    const totalTasks = (trip.todos?.length || 0) + (trip.packing?.length || 0);
    const completedTasks =
        (trip.todos?.filter((t) => t.isDone).length || 0) +
        (trip.packing?.filter((p) => p.isPacked).length || 0);
    const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    const startMs = parseDate(trip.startDate);
    const endMs = parseDate(trip.endDate);
    const dateRangeLabel =
        [
            startMs !== null ? dayFormatter.format(new Date(startMs)) : null,
            endMs !== null ? dayFormatter.format(new Date(endMs)) : null,
        ]
            .filter(Boolean)
            .join(" – ") || null;

    let countdownDays = null;
    if (sectionType === "upcoming" && startMs !== null) {
        const todayMs = Date.parse(new Date().toISOString().slice(0, 10));
        if (!Number.isNaN(todayMs)) {
            countdownDays = Math.max(0, Math.ceil((startMs - todayMs) / 86400000));
        }
    }

    const typeMeta = getTravelTypeMeta(trip.typeClass || trip.type);

    return (
        <article
            role="button"
            tabIndex={0}
            draggable
            onDragStart={(e) => onDragStart(e, trip, sectionType)}
            onClick={onClick}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onClick?.();
                }
            }}
            className="group snap-start shrink-0 flex w-[292px] min-h-[264px] flex-col overflow-hidden rounded-xl border border-(--color-border-primary) bg-(--color-bg-card) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--color-border-tertiary) hover:shadow-(--shadow-md) active:translate-y-0 cursor-pointer"
        >
            <div className="relative h-[156px] w-full overflow-hidden bg-(--color-bg-primary) pointer-events-none">
                <img
                    src={trip.image || FALLBACK_TRIP_IMAGE}
                    alt={trip.name}
                    onError={(e) => {
                        e.currentTarget.src = FALLBACK_TRIP_IMAGE;
                    }}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="scrim-cover" />
                {countdownDays !== null && (
                    <span
                        className={`absolute top-2.5 right-2.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tabular-nums backdrop-blur-sm ${
                            countdownDays < 7
                                ? "border-(--color-text-accent)/45 bg-black/65 text-(--color-text-accent)"
                                : "border-white/15 bg-black/55 text-white/90"
                        }`}
                    >
                        {countdownDays === 0 ? "Today" : `in ${countdownDays}d`}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col gap-2.5 p-4 pointer-events-none">
                <h3 className="text-[15px] font-semibold text-(--color-text-primary) truncate">
                    {trip.name}
                </h3>

                <div className="flex flex-wrap items-center gap-2">
                    {trip.type && (
                        <span
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${typeMeta.badgeClass}`}
                        >
                            <i className={`fi ${typeMeta.icon} text-[10px]`} aria-hidden="true" />
                            {trip.type}
                        </span>
                    )}
                    {dateRangeLabel && (
                        <span className="text-xs text-(--color-text-muted) tabular-nums">
                            {dateRangeLabel}
                        </span>
                    )}
                </div>

                <div className="mt-auto pt-2 flex flex-col gap-1.5">
                    {totalTasks > 0 ? (
                        <>
                            <div className="flex items-center justify-between text-[11px] text-(--color-text-muted) tabular-nums">
                                <span>Checklist</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="h-1 w-full overflow-hidden rounded-full bg-(--color-bg-primary)">
                                <div
                                    className="h-full rounded-full bg-(--color-primary-blue) transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </>
                    ) : (
                        <span className="text-[11px] text-(--color-text-muted)">Open to add details</span>
                    )}
                </div>
            </div>
        </article>
    );
}
