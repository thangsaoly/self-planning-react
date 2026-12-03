import { useState } from "react";

const COLORS = [
    "#2563EB",
    "#34D399",
    "#F08057",
    "#FBBF24",
    "#A78BFA",
    "#F472B6",
    "#2DD4BF",
];

function AmountInput({ value, onChange, className }) {
    const [isFocused, setIsFocused] = useState(false);
    const displayed = isFocused && Number(value) === 0 ? "" : value;

    return (
        <input
            type="number"
            min="0"
            value={displayed}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e) => onChange(e.target.value)}
            onWheel={(e) => e.currentTarget.blur()}
            className={className}
        />
    );
}

export default function CostsSection({
    costs,
    costNote,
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

    const total = costs.reduce((sum, c) => sum + (c.amount || 0), 0);

    return (
        <section className="rounded-2xl border border-(--color-border-secondary) bg-(--color-bg-secondary) p-5">
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={expanded}
                className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
            >
                <div className="flex items-center gap-2.5">
                    <i className="fi fi-rr-receipt flex items-center text-base text-(--color-primary-blue-light)" aria-hidden="true" />
                    <h2 className="text-base font-semibold text-(--color-text-primary)">Travel costs</h2>
                    <span className="rounded-full bg-(--color-white-alpha-10) px-2 py-0.5 text-[11px] font-medium text-(--color-text-secondary) tabular-nums">
                        ${total.toLocaleString()}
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
                                    value={costNote}
                                    onChange={(e) => onNoteChange(e.target.value)}
                                    placeholder="Optional budget note (currency, split)…"
                                    className={inputClasses}
                                />
                            </div>
                        )}
                        {costNote && !isEditing && (
                            <div className="mb-4 flex items-start gap-2 rounded-xl border border-(--color-border-primary) bg-(--color-callout-bg) p-3 text-xs leading-relaxed text-(--color-text-secondary)">
                                <i className="fi fi-rr-document flex items-center text-xs text-(--color-primary-blue-light) mt-0.5 shrink-0" aria-hidden="true" />
                                <span>{costNote}</span>
                            </div>
                        )}

                        {!isEditing && costs.length > 0 && (
                            <div className="mb-4 flex flex-col gap-3 rounded-xl border border-(--color-border-secondary) bg-(--color-bg-primary) p-4">
                                <div className="flex items-center justify-between text-xs text-(--color-text-muted)">
                                    <span>Budget distribution</span>
                                    <span className="tabular-nums text-(--color-text-secondary)">
                                        ${total.toLocaleString()} total
                                    </span>
                                </div>
                                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-(--color-bg-secondary)">
                                    {total > 0 ? (
                                        costs.map((c, i) => {
                                            const width = (c.amount / total) * 100;
                                            if (width === 0) return null;
                                            return (
                                                <div
                                                    key={i}
                                                    style={{
                                                        width: `${width}%`,
                                                        backgroundColor: COLORS[i % COLORS.length],
                                                    }}
                                                    title={`${c.name}: $${c.amount}`}
                                                />
                                            );
                                        })
                                    ) : (
                                        <div className="h-full w-full bg-white/8" />
                                    )}
                                </div>
                                {total > 0 ? (
                                    <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                                        {costs.map((c, i) => {
                                            if (c.amount === 0) return null;
                                            return (
                                                <div key={i} className="flex items-center gap-1.5 text-xs tabular-nums">
                                                    <span
                                                        className="h-2 w-2 rounded-full"
                                                        style={{ backgroundColor: COLORS[i % COLORS.length] }}
                                                    />
                                                    <span className="text-(--color-text-secondary)">{c.name}</span>
                                                    <span className="font-medium text-(--color-text-primary)">
                                                        {Math.round((c.amount / total) * 100)}%
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <p className="text-xs text-(--color-text-muted)">
                                        Switch to Edit mode to enter estimated amounts.
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="overflow-hidden rounded-xl border border-(--color-border-secondary)">
                            <table className="w-full text-sm tabular-nums">
                                <thead>
                                    <tr className="bg-(--color-table-header-bg) text-xs font-medium text-(--color-text-muted)">
                                        <th className="px-3.5 py-2.5 text-left">Category</th>
                                        <th className="px-3.5 py-2.5 text-right">Amount</th>
                                        {isEditing && <th className="w-10" />}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-(--color-table-border)">
                                    {costs.map((c, i) => (
                                        <tr key={i}>
                                            <td className="px-3.5 py-2.5">
                                                {isEditing ? (
                                                    <input
                                                        type="text"
                                                        value={c.name}
                                                        onChange={(e) => onUpdate(i, "name", e.target.value)}
                                                        placeholder="Cost item"
                                                        className={inputClasses}
                                                    />
                                                ) : (
                                                    <span className="flex items-center gap-2 text-(--color-text-primary)">
                                                        <span
                                                            className="h-2 w-2 rounded-full shrink-0"
                                                            style={{ backgroundColor: COLORS[i % COLORS.length] }}
                                                        />
                                                        {c.name}
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-3.5 py-2.5 text-right">
                                                {isEditing ? (
                                                    <AmountInput
                                                        value={c.amount}
                                                        onChange={(value) => onUpdate(i, "amount", value)}
                                                        className={`${inputClasses} no-spin text-right w-28 ml-auto`}
                                                    />
                                                ) : (
                                                    <span className="text-(--color-text-primary)">
                                                        ${(c.amount || 0).toLocaleString()}
                                                    </span>
                                                )}
                                            </td>
                                            {isEditing && (
                                                <td className="px-2 py-2.5 text-center">
                                                    <button
                                                        type="button"
                                                        onClick={() => onRemove(i)}
                                                        aria-label="Remove cost row"
                                                        className="p-1 text-(--color-text-muted) hover:text-rose-300 transition-colors cursor-pointer"
                                                    >
                                                        <i className="fi fi-rr-cross-small flex items-center text-base" aria-hidden="true" />
                                                    </button>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                    <tr className="bg-(--color-table-header-bg) font-semibold">
                                        <td className="px-3.5 py-2.5 text-(--color-text-primary)">Total</td>
                                        <td className="px-3.5 py-2.5 text-right text-(--color-total-highlight)">
                                            ${total.toLocaleString()}
                                        </td>
                                        {isEditing && <td />}
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        {isEditing && (
                            <button
                                type="button"
                                onClick={onAdd}
                                className="mt-3 text-xs font-medium text-(--color-link-interactive) hover:underline cursor-pointer"
                            >
                                + Add cost
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
