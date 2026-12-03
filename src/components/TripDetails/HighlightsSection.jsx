export default function HighlightsSection({
    highlights,
    highlightNote,
    isEditing,
    expanded,
    onToggle,
    onAdd,
    onUpdate,
    onRemove,
    onNoteChange,
}) {
    const inputClasses =
        "w-full rounded-lg border border-(--color-input-border) bg-(--color-input-bg) px-3 py-1.5 text-sm text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)";

    return (
        <section className="rounded-2xl border border-(--color-border-secondary) bg-(--color-bg-secondary) p-5">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
            >
                <div className="flex items-center gap-2.5">
                    <i className="fi fi-rr-star flex items-center text-base text-(--color-text-accent)" aria-hidden="true" />
                    <h2 className="text-base font-semibold text-(--color-text-primary)">Highlights</h2>
                    <span className="rounded-full bg-(--color-white-alpha-10) px-2 py-0.5 text-[11px] font-medium text-(--color-text-secondary) tabular-nums">
                        {highlights.length}
                    </span>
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
                        {isEditing && (
                            <div className="mb-3">
                                <input
                                    type="text"
                                    value={highlightNote}
                                    onChange={(e) => onNoteChange(e.target.value)}
                                    placeholder="Optional note for highlights…"
                                    className={inputClasses}
                                />
                            </div>
                        )}
                        {highlightNote && !isEditing && (
                            <div className="mb-3 flex items-start gap-2 rounded-xl border border-(--color-border-primary) bg-(--color-callout-bg) p-3 text-xs leading-relaxed text-(--color-text-secondary)">
                                <i className="fi fi-rr-document flex items-center text-xs text-(--color-text-accent) mt-0.5 shrink-0" aria-hidden="true" />
                                <span>{highlightNote}</span>
                            </div>
                        )}

                        <ul className="flex flex-col gap-2">
                            {highlights.map((h, i) => (
                                <li key={i} className="flex items-center gap-2.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-(--color-text-accent) shrink-0" aria-hidden="true" />
                                    {isEditing ? (
                                        <>
                                            <input
                                                type="text"
                                                value={h}
                                                onChange={(e) => onUpdate(i, e.target.value)}
                                                placeholder="Must-see spot or dish"
                                                className={`${inputClasses} flex-1`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => onRemove(i)}
                                                aria-label="Remove highlight"
                                                className="p-1 text-(--color-text-muted) hover:text-rose-300 transition-colors cursor-pointer"
                                            >
                                                <i className="fi fi-rr-cross-small flex items-center text-base" aria-hidden="true" />
                                            </button>
                                        </>
                                    ) : (
                                        <span className="text-sm text-(--color-text-primary)">{h}</span>
                                    )}
                                </li>
                            ))}
                        </ul>

                        {isEditing && (
                            <button
                                type="button"
                                onClick={onAdd}
                                className="mt-3 text-xs font-medium text-(--color-link-interactive) hover:underline cursor-pointer"
                            >
                                + Add highlight
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
