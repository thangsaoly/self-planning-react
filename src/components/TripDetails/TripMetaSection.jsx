export default function TripMetaSection({
    formData,
    isEditing,
    handleInputChange,
    travelStatusOptions,
    travelTypeOptions,
}) {
    const inputClasses =
        "rounded-lg border border-(--color-input-border) bg-(--color-input-bg) px-3 py-1.5 text-sm text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)";

    return (
        <section className="mb-10 border-b border-(--color-border-secondary) pb-7 pt-4">
            <div>
                {isEditing ? (
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Destination name"
                        aria-label="Destination name"
                        className="w-full bg-transparent border-b border-(--color-border-primary) pb-1 text-(length:--font-size-h1) font-bold tracking-[-0.025em] text-(--color-text-primary) placeholder:text-(--color-text-muted) outline-none focus:border-(--color-primary-blue-light)"
                    />
                ) : (
                    <h1 className="text-(length:--font-size-h1) font-bold tracking-[-0.025em] text-(--color-text-primary) leading-tight">
                        {formData.name}
                    </h1>
                )}
            </div>

            <dl className="mt-5 flex flex-col gap-3 text-sm">
                {/* Travel Date */}
                <div className="flex flex-wrap items-center gap-3">
                    <dt className="flex w-32 items-center gap-2 text-(--color-text-muted)">
                        <i className="fi fi-rr-calendar flex items-center text-sm" aria-hidden="true" />
                        <span>Dates</span>
                    </dt>
                    <dd className="text-(--color-text-primary) tabular-nums">
                        {isEditing ? (
                            <div className="flex flex-wrap items-center gap-2">
                                <input
                                    type="date"
                                    name="startDate"
                                    aria-label="Start date"
                                    value={formData.startDate}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                />
                                <span className="text-(--color-text-muted)">to</span>
                                <input
                                    type="date"
                                    name="endDate"
                                    aria-label="End date"
                                    value={formData.endDate}
                                    onChange={handleInputChange}
                                    className={inputClasses}
                                />
                            </div>
                        ) : (
                            <span className={formData.startDate && formData.endDate ? "" : "text-(--color-text-muted)"}>
                                {formData.startDate && formData.endDate
                                    ? `${formData.startDate} – ${formData.endDate}`
                                    : "Not set"}
                            </span>
                        )}
                    </dd>
                </div>

                {/* Travel Status */}
                <div className="flex flex-wrap items-center gap-3">
                    <dt className="flex w-32 items-center gap-2 text-(--color-text-muted)">
                        <i className="fi fi-rr-flag flex items-center text-sm" aria-hidden="true" />
                        <span>Stage</span>
                    </dt>
                    <dd className="text-(--color-text-primary)">
                        {isEditing ? (
                            <select
                                name="travelStatus"
                                aria-label="Trip stage"
                                value={formData.travelStatus}
                                onChange={handleInputChange}
                                className={`${inputClasses} w-44`}
                            >
                                {travelStatusOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <span className="capitalize">{formData.travelStatus}</span>
                        )}
                    </dd>
                </div>

                {/* Travel Type */}
                <div className="flex flex-wrap items-center gap-3">
                    <dt className="flex w-32 items-center gap-2 text-(--color-text-muted)">
                        <i className="fi fi-rr-tag flex items-center text-sm" aria-hidden="true" />
                        <span>Type</span>
                    </dt>
                    <dd className="text-(--color-text-primary)">
                        {isEditing ? (
                            <select
                                name="travelType"
                                aria-label="Trip type"
                                value={formData.travelType}
                                onChange={handleInputChange}
                                className={`${inputClasses} w-44`}
                            >
                                <option value="" disabled>
                                    Select type
                                </option>
                                {travelTypeOptions.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        ) : (
                            <span className={formData.travelType ? "" : "text-(--color-text-muted)"}>
                                {formData.travelType || "Not set"}
                            </span>
                        )}
                    </dd>
                </div>

                {isEditing && (
                    <div className="flex flex-wrap items-center gap-3">
                        <dt className="flex w-32 items-center gap-2 text-(--color-text-muted)">
                            <i className="fi fi-rr-picture flex items-center text-sm" aria-hidden="true" />
                            <span>Cover URL</span>
                        </dt>
                        <dd className="flex-1 min-w-[220px]">
                            <input
                                type="url"
                                name="image"
                                aria-label="Cover image URL"
                                value={formData.image}
                                onChange={handleInputChange}
                                placeholder="https://example.com/photo.jpg"
                                className={`${inputClasses} w-full max-w-md`}
                            />
                        </dd>
                    </div>
                )}
            </dl>
        </section>
    );
}
