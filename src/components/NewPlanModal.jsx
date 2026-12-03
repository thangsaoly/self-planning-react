import { useState, useEffect } from "react";
import { useToast } from "../context/ToastContext";
import {
    TRAVEL_TYPE_OPTIONS,
    TRAVEL_STATUS_OPTIONS,
    FALLBACK_TRIP_IMAGE,
    getTravelTypeMeta,
} from "../utils/travelTypes";

export default function NewPlanModal({ isOpen, onClose, onSubmit, targetSection }) {
    const { addToast } = useToast();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        title: "",
        heroImageUrl: "",
        startDate: "",
        endDate: "",
        travelStatus: targetSection || "upcoming",
        travelType: "",
    });

    const [days, setDays] = useState([
        {
            day: 1,
            activities: [{ title: "", isDone: false }],
        },
    ]);

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData((prev) => ({
                ...prev,
                travelStatus: targetSection || "upcoming",
            }));
        }
    }, [isOpen, targetSection]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
                setStep(1);
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleActivityChange = (dayIndex, activityIndex, value) => {
        setDays((prev) =>
            prev.map((day, dIdx) =>
                dIdx !== dayIndex
                    ? day
                    : {
                          ...day,
                          activities: day.activities.map((act, aIdx) =>
                              aIdx === activityIndex ? { ...act, title: value } : act
                          ),
                      }
            )
        );
    };

    const addActivity = (dayIndex) => {
        setDays((prev) =>
            prev.map((day, dIdx) =>
                dIdx !== dayIndex
                    ? day
                    : {
                          ...day,
                          activities: [...day.activities, { title: "", isDone: false }],
                      }
            )
        );
    };

    const removeActivity = (dayIndex, activityIndex) => {
        setDays((prev) =>
            prev.map((day, dIdx) =>
                dIdx !== dayIndex
                    ? day
                    : {
                          ...day,
                          activities: day.activities.filter((_, aIdx) => aIdx !== activityIndex),
                      }
            )
        );
    };

    const addDay = () => {
        setDays((prev) => [
            ...prev,
            {
                day: prev.length + 1,
                activities: [{ title: "", isDone: false }],
            },
        ]);
    };

    const removeDay = (dayIndex) => {
        if (days.length <= 1) return;
        setDays((prev) =>
            prev
                .filter((_, i) => i !== dayIndex)
                .map((day, i) => ({ ...day, day: i + 1 }))
        );
    };

    const handleNext = () => {
        if (step === 1 && !formData.title.trim()) {
            addToast("Enter a destination name to continue", "error");
            return;
        }
        if (step === 2 && !formData.travelType) {
            addToast("Select a travel type to continue", "error");
            return;
        }
        setStep((prev) => prev + 1);
    };

    const handleBack = () => setStep((prev) => prev - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const defaultImage = getTravelTypeMeta(formData.travelType).defaultImage;
        const cleanedItinerary = days
            .map((day) => ({
                ...day,
                activities: day.activities.filter((a) => a.title.trim()),
            }))
            .filter((day) => day.activities.length > 0);

        const cardData = {
            id: crypto.randomUUID(),
            name: formData.title.trim(),
            type: formData.travelType,
            typeClass: formData.travelType,
            image: formData.heroImageUrl.trim() || defaultImage,
            startDate: formData.startDate || "",
            endDate: formData.endDate || "",
            todos: [],
            packing: [],
            itinerary: cleanedItinerary,
        };

        onSubmit(cardData, formData.travelStatus);

        setFormData({
            title: "",
            heroImageUrl: "",
            startDate: "",
            endDate: "",
            travelStatus: targetSection || "upcoming",
            travelType: "",
        });
        setDays([{ day: 1, activities: [{ title: "", isDone: false }] }]);
        setStep(1);
        setIsSubmitting(false);
        onClose();
    };

    if (!isOpen) return null;

    const getDayCardClass = (index) => {
        const themes = [
            "bg-(--color-planner-day1-bg)",
            "bg-(--color-planner-day2-bg)",
            "bg-(--color-planner-day3-bg)",
        ];
        return themes[index % 3];
    };

    const previewImage =
        formData.heroImageUrl.trim() ||
        (formData.travelType && getTravelTypeMeta(formData.travelType).defaultImage) ||
        FALLBACK_TRIP_IMAGE;

    const inputClass =
        "w-full rounded-lg border border-(--color-input-border) bg-(--color-input-bg) px-3.5 py-2.5 text-sm text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)";

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-plan-title"
            className="fixed inset-0 z-[160] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-backdrop-in"
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                    setStep(1);
                }
            }}
        >
            <div className="relative flex w-full max-w-3xl max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) shadow-(--shadow-lg) animate-scale-up">
                <button
                    type="button"
                    onClick={() => {
                        onClose();
                        setStep(1);
                    }}
                    aria-label="Close new trip dialog"
                    className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75 cursor-pointer"
                >
                    <i className="fi fi-rr-cross-small text-lg" aria-hidden="true" />
                </button>

                {/* Cover Header */}
                <div className="relative h-48 w-full shrink-0 overflow-hidden">
                    <img
                        src={previewImage}
                        alt="Trip cover preview"
                        onError={(e) => {
                            e.currentTarget.src = FALLBACK_TRIP_IMAGE;
                        }}
                        className="h-full w-full object-cover"
                    />
                    <div className="scrim-hero" />
                    <div className="absolute inset-x-6 bottom-4 flex items-end justify-between gap-4">
                        <div>
                            <h2 id="new-plan-title" className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white">
                                {step === 1 ? "Where are you heading?" : step === 2 ? "Trip details" : "Draft itinerary"}
                            </h2>
                            <p className="mt-0.5 text-xs text-white/75 tabular-nums">Step {step} of 3</p>
                        </div>
                        <div className="flex gap-1.5" aria-hidden="true">
                            {[1, 2, 3].map((s) => (
                                <span
                                    key={s}
                                    className={`h-1.5 w-10 rounded-full transition-colors duration-300 ${
                                        step >= s ? "bg-(--color-primary-blue-light)" : "bg-white/25"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <form
                    onSubmit={
                        step === 3
                            ? handleSubmit
                            : (e) => {
                                  e.preventDefault();
                                  handleNext();
                              }
                    }
                    className="flex flex-1 min-h-[340px] flex-col gap-6 overflow-y-auto p-6 sm:p-7"
                >
                    {step === 1 && (
                        <div key="step-1" className="flex flex-col gap-6 animate-tab-in">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="new-trip-title" className="text-xs font-medium text-(--color-text-secondary)">
                                    Destination name
                                </label>
                                <input
                                    id="new-trip-title"
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="e.g. Siem Reap, Kyoto, Lisbon"
                                    className="w-full rounded-xl border border-(--color-input-border) bg-(--color-input-bg) px-4 py-3 text-lg font-medium text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)"
                                    autoFocus
                                />
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <span className="text-xs font-medium text-(--color-text-secondary)">
                                    Travel dates (optional)
                                </span>
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="new-trip-start" className="text-[11px] text-(--color-text-muted)">
                                            Start date
                                        </label>
                                        <input
                                            id="new-trip-start"
                                            type="date"
                                            name="startDate"
                                            value={formData.startDate}
                                            onChange={handleInputChange}
                                            className={inputClass}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="new-trip-end" className="text-[11px] text-(--color-text-muted)">
                                            End date
                                        </label>
                                        <input
                                            id="new-trip-end"
                                            type="date"
                                            name="endDate"
                                            value={formData.endDate}
                                            onChange={handleInputChange}
                                            className={inputClass}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div key="step-2" className="flex flex-col gap-6 animate-tab-in">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="new-trip-status" className="text-xs font-medium text-(--color-text-secondary)">
                                        Trip stage
                                    </label>
                                    <select
                                        id="new-trip-status"
                                        name="travelStatus"
                                        value={formData.travelStatus}
                                        onChange={handleInputChange}
                                        className={inputClass}
                                    >
                                        {TRAVEL_STATUS_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label htmlFor="new-trip-type" className="text-xs font-medium text-(--color-text-secondary)">
                                        Trip type
                                    </label>
                                    <select
                                        id="new-trip-type"
                                        name="travelType"
                                        value={formData.travelType}
                                        onChange={handleInputChange}
                                        className={inputClass}
                                    >
                                        <option value="" disabled>
                                            Choose a type
                                        </option>
                                        {TRAVEL_TYPE_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="new-trip-image" className="text-xs font-medium text-(--color-text-secondary)">
                                    Cover image URL (optional)
                                </label>
                                <input
                                    id="new-trip-image"
                                    type="url"
                                    name="heroImageUrl"
                                    value={formData.heroImageUrl}
                                    onChange={handleInputChange}
                                    placeholder="Leave blank to use a default photo for this trip type"
                                    className={inputClass}
                                />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div key="step-3" className="flex flex-1 flex-col gap-3 animate-tab-in">
                            <p className="text-sm text-(--color-text-secondary)">
                                Sketch a few day-by-day stops now, or skip and fill them in later.
                            </p>
                            <div className="flex gap-3.5 overflow-x-auto pb-2 pt-1">
                                {days.map((day, dayIndex) => (
                                    <div
                                        key={dayIndex}
                                        className={`shrink-0 w-56 rounded-xl border border-(--color-border-secondary) p-3.5 ${getDayCardClass(dayIndex)}`}
                                    >
                                        <div className="mb-3 flex items-center justify-between">
                                            <span className="rounded-md bg-white/12 px-2.5 py-0.5 text-xs font-semibold text-(--color-text-primary)">
                                                Day {day.day}
                                            </span>
                                            {days.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeDay(dayIndex)}
                                                    aria-label={`Remove day ${day.day}`}
                                                    className="rounded-md p-1 text-(--color-text-muted) hover:bg-white/10 hover:text-rose-300 transition-colors cursor-pointer"
                                                >
                                                    <i className="fi fi-rr-trash flex items-center text-xs" aria-hidden="true" />
                                                </button>
                                            )}
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            {day.activities.map((activity, actIndex) => (
                                                <div
                                                    key={actIndex}
                                                    className="group flex items-center gap-1.5 rounded-lg bg-black/25 px-2.5 py-2"
                                                >
                                                    <input
                                                        type="text"
                                                        value={activity.title}
                                                        onChange={(e) =>
                                                            handleActivityChange(dayIndex, actIndex, e.target.value)
                                                        }
                                                        placeholder="Add activity…"
                                                        className="flex-1 bg-transparent border-none outline-none text-xs text-(--color-text-primary) placeholder:text-(--color-text-muted)"
                                                    />
                                                    {day.activities.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeActivity(dayIndex, actIndex)}
                                                            aria-label="Remove activity"
                                                            className="text-(--color-text-muted) hover:text-rose-300 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                                                        >
                                                            <i className="fi fi-rr-cross-small flex items-center text-sm" aria-hidden="true" />
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() => addActivity(dayIndex)}
                                                className="w-full rounded-lg border border-dashed border-white/20 py-1.5 text-xs font-medium text-(--color-text-secondary) hover:border-white/40 hover:bg-white/5 hover:text-(--color-text-primary) transition-colors cursor-pointer"
                                            >
                                                + Activity
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={addDay}
                                    className="shrink-0 w-44 min-h-[180px] rounded-xl border border-dashed border-(--color-new-plan-dashed) flex flex-col items-center justify-center gap-2 text-(--color-text-muted) transition-colors hover:border-(--color-primary-blue-light) hover:bg-(--color-bg-card) hover:text-(--color-text-primary) cursor-pointer"
                                >
                                    <i className="fi fi-rr-plus flex items-center text-base" aria-hidden="true" />
                                    <span className="text-xs font-medium">Add day</span>
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="mt-auto flex items-center justify-between border-t border-(--color-border-secondary) pt-4">
                        {step > 1 ? (
                            <button
                                type="button"
                                onClick={handleBack}
                                className="rounded-lg border border-(--color-border-primary) px-4 py-2 text-sm font-medium text-(--color-text-secondary) hover:bg-(--color-bg-card) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                            >
                                Back
                            </button>
                        ) : (
                            <div />
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-2 rounded-lg bg-(--color-primary-blue) px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-(--color-primary-blue-hover) disabled:opacity-50 cursor-pointer"
                        >
                            {step < 3 ? "Continue" : isSubmitting ? "Creating…" : "Create trip"}
                            {step < 3 && <i className="fi fi-rr-arrow-right flex items-center text-xs" aria-hidden="true" />}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
