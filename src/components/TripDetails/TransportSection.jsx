export default function TransportSection({ transport, isEditing, expanded, onToggle, onAdd, onUpdate, onRemove }) {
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
                    <i className="fi fi-rr-car-side flex items-center text-base text-(--color-primary-blue-light)" aria-hidden="true" />
                    <h2 className="text-base font-semibold text-(--color-text-primary)">Transport</h2>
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
                    <div className="mt-4 flex flex-col gap-2.5">
                        {transport.map((t, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-2.5 rounded-xl border border-(--color-border-secondary) bg-(--color-callout-bg) p-3"
                            >
                                <i className="fi fi-rr-route text-xs text-(--color-text-muted) flex items-center shrink-0" aria-hidden="true" />
                                {isEditing ? (
                                    <>
                                        <input
                                            type="text"
                                            value={t.text}
                                            onChange={(e) => onUpdate(i, e.target.value)}
                                            placeholder="Rental car, train pass, tuk-tuk…"
                                            className={`${inputClasses} flex-1`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => onRemove(i)}
                                            aria-label="Remove transport entry"
                                            className="p-1 text-(--color-text-muted) hover:text-rose-300 transition-colors cursor-pointer"
                                        >
                                            <i className="fi fi-rr-cross-small flex items-center text-base" aria-hidden="true" />
                                        </button>
                                    </>
                                ) : (
                                    <span className={`text-sm ${t.text ? "text-(--color-text-primary)" : "text-(--color-text-muted)"}`}>
                                        {t.text || "Not set"}
                                    </span>
                                )}
                            </div>
                        ))}
                        {isEditing && (
                            <button
                                type="button"
                                onClick={onAdd}
                                className="mt-1 w-fit text-xs font-medium text-(--color-link-interactive) hover:underline cursor-pointer"
                            >
                                + Add transport
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
