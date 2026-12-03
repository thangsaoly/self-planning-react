export default function BookingSection({ booking, isEditing, expanded, onToggle, onChange }) {
    const inputClasses =
        "w-full rounded-lg border border-(--color-input-border) bg-(--color-input-bg) px-3 py-2 text-sm text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)";

    return (
        <section className="rounded-2xl border border-(--color-border-secondary) bg-(--color-bg-secondary) p-5">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
            >
                <div className="flex items-center gap-2.5">
                    <i className="fi fi-rr-plane-alt flex items-center text-base text-(--color-primary-blue-light)" aria-hidden="true" />
                    <h2 className="text-base font-semibold text-(--color-text-primary)">Booking details</h2>
                </div>
                <i
                    className={`fi fi-rr-angle-small-down text-lg text-(--color-text-muted) transition-transform duration-200 ${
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
                    <div className="mt-4 flex flex-col gap-3">
                        <div className="rounded-xl border border-(--color-border-secondary) bg-(--color-callout-bg) p-3.5">
                            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-(--color-text-muted)">
                                <i className="fi fi-rr-plane-departure flex items-center text-xs" aria-hidden="true" />
                                Departure
                            </span>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={booking.departure || ""}
                                    onChange={(e) => onChange({ ...booking, departure: e.target.value })}
                                    placeholder="Flight or station, date & time"
                                    className={inputClasses}
                                />
                            ) : (
                                <p className={`text-sm ${booking.departure ? "text-(--color-text-primary)" : "text-(--color-text-muted)"}`}>
                                    {booking.departure || "Not set"}
                                </p>
                            )}
                        </div>

                        <div className="rounded-xl border border-(--color-border-secondary) bg-(--color-callout-bg) p-3.5">
                            <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-(--color-text-muted)">
                                <i className="fi fi-rr-plane-arrival flex items-center text-xs" aria-hidden="true" />
                                Arrival
                            </span>
                            {isEditing ? (
                                <input
                                    type="text"
                                    value={booking.arrival || ""}
                                    onChange={(e) => onChange({ ...booking, arrival: e.target.value })}
                                    placeholder="Destination airport, hotel check-in"
                                    className={inputClasses}
                                />
                            ) : (
                                <p className={`text-sm ${booking.arrival ? "text-(--color-text-primary)" : "text-(--color-text-muted)"}`}>
                                    {booking.arrival || "Not set"}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
