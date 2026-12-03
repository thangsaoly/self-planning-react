export default function GoogleMapsSection({ googleMapsLink, isEditing, expanded, onToggle, onChange }) {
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
                    <i className="fi fi-rr-map-marker flex items-center text-base text-(--color-primary-blue-light)" aria-hidden="true" />
                    <h2 className="text-base font-semibold text-(--color-text-primary)">Map &amp; route link</h2>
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
                    <div className="mt-4">
                        <div className="rounded-xl border border-(--color-border-secondary) bg-(--color-callout-bg) p-3.5">
                            {isEditing ? (
                                <input
                                    type="url"
                                    value={googleMapsLink}
                                    onChange={(e) => onChange(e.target.value)}
                                    placeholder="Paste Google Maps list or route link…"
                                    className={inputClasses}
                                />
                            ) : googleMapsLink ? (
                                <a
                                    href={googleMapsLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm font-medium text-(--color-link-interactive) hover:underline"
                                >
                                    <i className="fi fi-rr-arrow-up-right-from-square flex items-center text-xs" aria-hidden="true" />
                                    Open saved route in Google Maps
                                </a>
                            ) : (
                                <p className="text-sm text-(--color-text-muted)">No map link added yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
