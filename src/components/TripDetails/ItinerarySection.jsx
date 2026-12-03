export default function ItinerarySection({
    days,
    isEditing,
    expanded,
    onToggle,
    onActivityChange,
    onToggleActivity,
    onAddActivity,
    onRemoveActivity,
    onAddDay,
    onRemoveDay,
}) {
    const getDayCardClass = (index) => {
        const themes = [
            "bg-(--color-planner-day1-bg)",
            "bg-(--color-planner-day2-bg)",
            "bg-(--color-planner-day3-bg)",
        ];
        return themes[index % 3];
    };

    const totalActivities = days.reduce((sum, day) => sum + day.activities.length, 0);
    const doneActivities = days.reduce(
        (sum, day) => sum + day.activities.filter((a) => a.isDone).length,
        0
    );

    return (
        <section className="mb-10">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                className="group flex w-full items-center justify-between gap-3 rounded-xl px-1 py-2 text-left transition-colors hover:text-white cursor-pointer"
            >
                <div className="flex items-center gap-2.5">
                    <i className="fi fi-rr-route text-base text-(--color-text-accent)" aria-hidden="true" />
                    <h2 className="text-lg font-semibold tracking-[-0.015em] text-(--color-text-primary)">
                        Itinerary
                    </h2>
                    <span className="rounded-full bg-(--color-white-alpha-10) px-2.5 py-0.5 text-xs font-medium text-(--color-text-secondary) tabular-nums">
                        {doneActivities}/{totalActivities}
                    </span>
                </div>
                <i
                    className={`fi fi-rr-angle-small-down text-lg text-(--color-text-muted) transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-(--color-text-primary) ${
                        expanded ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                />
            </button>

            <div
                className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
                <div className="min-h-0 overflow-hidden">
                    <div className="pt-4">
                        <div className="flex items-stretch gap-4 overflow-x-auto pb-2">
                            {days.map((day, dayIndex) => (
                                <div
                                    key={dayIndex}
                                    className={`shrink-0 w-[240px] min-h-[280px] rounded-xl border border-(--color-border-primary) p-4 ${getDayCardClass(dayIndex)}`}
                                >
                                    <div className="mb-3.5 flex items-center justify-between">
                                        <span className="inline-block rounded-md bg-white/12 px-2.5 py-0.5 text-xs font-semibold text-(--color-text-primary)">
                                            Day {day.day}
                                        </span>
                                        {isEditing && days.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => onRemoveDay(dayIndex)}
                                                aria-label={`Remove day ${day.day}`}
                                                className="rounded p-1 text-xs text-(--color-text-muted) hover:text-rose-300 cursor-pointer"
                                            >
                                                <i className="fi fi-rr-cross-small text-sm" aria-hidden="true" />
                                            </button>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-2.5">
                                        {day.activities.map((activity, actIndex) => (
                                            <div
                                                key={actIndex}
                                                className="rounded-lg bg-black/22 p-3 transition-colors hover:bg-black/32"
                                            >
                                                <div className="mb-2 flex items-start justify-between gap-2">
                                                    {isEditing ? (
                                                        <input
                                                            type="text"
                                                            value={activity.title}
                                                            onChange={(e) =>
                                                                onActivityChange(dayIndex, actIndex, e.target.value)
                                                            }
                                                            placeholder="Activity"
                                                            className="w-full bg-transparent border-none outline-none text-sm text-(--color-text-primary) placeholder:text-(--color-text-muted)"
                                                        />
                                                    ) : (
                                                        <span
                                                            className={`text-sm leading-snug transition-colors ${
                                                                activity.isDone
                                                                    ? "line-through text-(--color-text-muted)"
                                                                    : "text-(--color-text-primary)"
                                                            }`}
                                                        >
                                                            {activity.title}
                                                        </span>
                                                    )}
                                                    {isEditing && day.activities.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => onRemoveActivity(dayIndex, actIndex)}
                                                            aria-label="Remove activity"
                                                            className="text-(--color-text-muted) hover:text-rose-300 cursor-pointer"
                                                        >
                                                            <i className="fi fi-rr-cross-small text-sm" aria-hidden="true" />
                                                        </button>
                                                    )}
                                                </div>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={activity.isDone}
                                                        onChange={() => onToggleActivity(dayIndex, actIndex)}
                                                        className="trip-check"
                                                    />
                                                    <span className="text-xs text-(--color-text-secondary)">Done</span>
                                                </label>
                                            </div>
                                        ))}

                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={() => onAddActivity(dayIndex)}
                                                className="w-full rounded-lg border border-dashed border-white/20 py-2 text-xs font-medium text-(--color-text-secondary) hover:border-white/40 hover:bg-white/5 hover:text-(--color-text-primary) transition-colors cursor-pointer"
                                            >
                                                + Add activity
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={onAddDay}
                                    className="shrink-0 w-[200px] min-h-[280px] rounded-xl border border-dashed border-(--color-new-plan-dashed) flex flex-col items-center justify-center gap-2 text-(--color-text-muted) transition-colors hover:border-(--color-primary-blue-light) hover:bg-(--color-bg-card) hover:text-(--color-text-primary) cursor-pointer"
                                >
                                    <i className="fi fi-rr-plus text-base" aria-hidden="true" />
                                    <span className="text-xs font-medium">Add day</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
