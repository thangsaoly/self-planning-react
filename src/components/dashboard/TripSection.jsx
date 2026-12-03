import { useState, useMemo, useEffect, useRef } from "react";
import TripCard from "./TripCard";
import NewPlanCard from "./NewPlanCard";
import { TRAVEL_TYPE_OPTIONS } from "../../utils/travelTypes";

const SORT_OPTIONS = [
    { value: "default", label: "Default order" },
    { value: "a-z", label: "Name (A–Z)" },
    { value: "z-a", label: "Name (Z–A)" },
];

const FILTER_OPTIONS = [
    { value: "all", label: "All types" },
    ...TRAVEL_TYPE_OPTIONS,
];

const RAIL_SCROLL_STEP = 312;

export default function TripSection({
    iconClass = "fi-rr-map-marker",
    title,
    trips,
    sectionType,
    onNewPlan,
    onTripClick,
    onDragStart,
    onDrop,
}) {
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [filterType, setFilterType] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [sortOrder, setSortOrder] = useState("default");
    const [isSortOpen, setIsSortOpen] = useState(false);
    const [isDragOver, setIsDragOver] = useState(false);

    const dragDepth = useRef(0);
    const railRef = useRef(null);
    const controlsRef = useRef(null);

    const processedTrips = useMemo(() => {
        let result = [...trips];

        if (filterType !== "all") {
            result = result.filter((trip) => (trip.typeClass || trip.type) === filterType);
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(
                (trip) =>
                    trip.name?.toLowerCase().includes(query) ||
                    trip.type?.toLowerCase().includes(query)
            );
        }

        if (sortOrder === "a-z") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortOrder === "z-a") {
            result.sort((a, b) => b.name.localeCompare(a.name));
        }

        return result;
    }, [trips, filterType, searchQuery, sortOrder]);

    const closeAllPopovers = () => {
        setIsFilterOpen(false);
        setIsSortOpen(false);
        setIsSearchOpen(false);
    };

    const clearFilters = () => {
        setSearchQuery("");
        setFilterType("all");
        setSortOrder("default");
    };

    const hasActiveFilters = Boolean(searchQuery) || filterType !== "all" || sortOrder !== "default";
    const anyPopoverOpen = isFilterOpen || isSortOpen || isSearchOpen;

    useEffect(() => {
        if (!anyPopoverOpen) return undefined;
        const handleMouseDown = (e) => {
            if (controlsRef.current && !controlsRef.current.contains(e.target)) {
                closeAllPopovers();
            }
        };
        const handleKeyDown = (e) => {
            if (e.key === "Escape") closeAllPopovers();
        };
        document.addEventListener("mousedown", handleMouseDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("mousedown", handleMouseDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [anyPopoverOpen]);

    const activeChips = [];
    if (searchQuery) {
        activeChips.push({
            key: "search",
            label: `"${searchQuery}"`,
            onClear: () => setSearchQuery(""),
        });
    }
    if (filterType !== "all") {
        activeChips.push({
            key: "type",
            label: FILTER_OPTIONS.find((opt) => opt.value === filterType)?.label || filterType,
            onClear: () => setFilterType("all"),
        });
    }
    if (sortOrder !== "default") {
        activeChips.push({
            key: "sort",
            label: SORT_OPTIONS.find((opt) => opt.value === sortOrder)?.label || sortOrder,
            onClear: () => setSortOrder("default"),
        });
    }

    const handleDragEnter = (e) => {
        e.preventDefault();
        dragDepth.current += 1;
        setIsDragOver(true);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDragLeave = () => {
        dragDepth.current -= 1;
        if (dragDepth.current <= 0) {
            dragDepth.current = 0;
            setIsDragOver(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        dragDepth.current = 0;
        setIsDragOver(false);
        onDrop(e, sectionType);
    };

    const scrollRail = (direction) => {
        railRef.current?.scrollBy({ left: direction * RAIL_SCROLL_STEP, behavior: "smooth" });
    };

    const toolbarBtnClass = (active) =>
        `flex h-8 w-8 items-center justify-center rounded-lg border text-sm transition-colors cursor-pointer ${
            active
                ? "border-(--color-primary-blue)/45 bg-(--color-primary-blue-subtle) text-(--color-primary-blue-light)"
                : "border-(--color-border-secondary) bg-(--color-bg-card) text-(--color-text-secondary) hover:border-(--color-border-primary) hover:text-(--color-text-primary)"
        }`;

    const sectionAccent =
        sectionType === "visiting"
            ? "border-(--color-accent-border) bg-(--color-accent-subtle) text-(--color-text-accent)"
            : sectionType === "visited"
              ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-400"
              : "border-(--color-primary-blue)/35 bg-(--color-primary-blue-subtle) text-(--color-primary-blue-light)";

    return (
        <section
            aria-label={`${title} trips`}
            className={`relative flex w-full flex-col gap-5 rounded-2xl border p-5 sm:p-6 transition-colors ${
                isDragOver
                    ? "border-(--color-primary-blue-light) bg-(--color-bg-secondary)"
                    : "border-(--color-border-secondary) bg-(--color-bg-secondary)"
            }`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            {isDragOver && (
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-(--color-drag-tint)" />
            )}

            <div className="flex flex-col gap-3.5 w-full" ref={controlsRef}>
                <div className="flex items-center justify-between gap-4 w-full">
                    <div className="flex items-center gap-3">
                        <span className={`flex h-8 w-8 items-center justify-center rounded-lg border ${sectionAccent}`}>
                            <i className={`fi ${iconClass} flex items-center text-sm`} aria-hidden="true" />
                        </span>
                        <h2 className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-(--color-text-primary)">
                            {title}
                        </h2>
                        <span className="rounded-full bg-(--color-white-alpha-10) px-2 py-0.5 text-xs font-medium text-(--color-text-secondary) tabular-nums">
                            {trips.length}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 relative">
                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="rounded-lg border border-(--color-border-primary) px-2.5 py-1 text-xs font-medium text-(--color-text-secondary) hover:bg-(--color-bg-card) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                            >
                                Reset
                            </button>
                        )}

                        {/* Filter */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsFilterOpen((v) => !v);
                                    setIsSortOpen(false);
                                    setIsSearchOpen(false);
                                }}
                                aria-label={`Filter ${title} trips`}
                                aria-expanded={isFilterOpen}
                                className={toolbarBtnClass(isFilterOpen || filterType !== "all")}
                            >
                                <i className="fi fi-rr-bars-filter flex items-center" aria-hidden="true" />
                            </button>
                            {isFilterOpen && (
                                <div className="absolute right-0 top-10 z-20 min-w-[160px] rounded-xl border border-(--color-border-primary) bg-(--color-bg-card) p-1.5 shadow-(--shadow-lg) animate-scale-up origin-top-right">
                                    {FILTER_OPTIONS.map((opt) => (
                                        <button
                                            key={opt.value}
                                            type="button"
                                            onClick={() => {
                                                setFilterType(opt.value);
                                                setIsFilterOpen(false);
                                            }}
                                            className={`w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors cursor-pointer ${
                                                filterType === opt.value
                                                    ? "bg-(--color-primary-blue-subtle) text-(--color-primary-blue-light) font-medium"
                                                    : "text-(--color-text-primary) hover:bg-(--color-white-alpha-10)"
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Sort */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsSortOpen((v) => !v);
                                    setIsFilterOpen(false);
                                    setIsSearchOpen(false);
                                }}
                                aria-label={`Sort ${title} trips`}
                                aria-expanded={isSortOpen}
                                className={toolbarBtnClass(isSortOpen || sortOrder !== "default")}
                            >
                                <i className="fi fi-rr-sort-alt flex items-center" aria-hidden="true" />
                            </button>
                            {isSortOpen && (
                                <div className="absolute right-0 top-10 z-20 min-w-[150px] rounded-xl border border-(--color-border-primary) bg-(--color-bg-card) p-1.5 shadow-(--shadow-lg) animate-scale-up origin-top-right">
                                    {SORT_OPTIONS.map((opt) => (
                                        <button
                                            key={opt.value}
                                            type="button"
                                            onClick={() => {
                                                setSortOrder(opt.value);
                                                setIsSortOpen(false);
                                            }}
                                            className={`w-full rounded-lg px-3 py-1.5 text-left text-sm transition-colors cursor-pointer ${
                                                sortOrder === opt.value
                                                    ? "bg-(--color-primary-blue-subtle) text-(--color-primary-blue-light) font-medium"
                                                    : "text-(--color-text-primary) hover:bg-(--color-white-alpha-10)"
                                            }`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Search */}
                        <button
                            type="button"
                            onClick={() => {
                                setIsSearchOpen((v) => !v);
                                setIsFilterOpen(false);
                                setIsSortOpen(false);
                            }}
                            aria-label={`Search ${title} trips`}
                            aria-expanded={isSearchOpen}
                            className={toolbarBtnClass(isSearchOpen || Boolean(searchQuery))}
                        >
                            <i className="fi fi-rr-search flex items-center" aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {activeChips.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {activeChips.map((chip) => (
                            <span
                                key={chip.key}
                                className="inline-flex items-center gap-1.5 rounded-full border border-(--color-border-primary) bg-(--color-bg-card) px-2.5 py-1 text-xs text-(--color-text-primary)"
                            >
                                {chip.label}
                                <button
                                    type="button"
                                    onClick={chip.onClear}
                                    aria-label={`Remove ${chip.key} filter`}
                                    className="text-(--color-text-muted) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                                >
                                    <i className="fi fi-rr-cross-small flex items-center" aria-hidden="true" />
                                </button>
                            </span>
                        ))}
                    </div>
                )}

                {isSearchOpen && (
                    <div className="flex w-full items-center gap-2.5 rounded-xl border border-(--color-input-border) bg-(--color-input-bg) px-3.5 py-2 animate-fade-in">
                        <i className="fi fi-rr-search text-sm text-(--color-text-muted) flex items-center" aria-hidden="true" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={`Search ${title.toLowerCase()} trips…`}
                            className="flex-1 bg-transparent border-none outline-none text-sm text-(--color-text-primary) placeholder:text-(--color-input-placeholder)"
                            autoFocus
                        />
                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                aria-label="Clear search"
                                className="text-(--color-text-muted) hover:text-(--color-text-primary) cursor-pointer"
                            >
                                <i className="fi fi-rr-cross-small flex items-center" aria-hidden="true" />
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Cards Rail */}
            <div className="relative w-full group/rail">
                <div
                    ref={railRef}
                    className="flex flex-nowrap items-stretch gap-5 overflow-x-auto overflow-y-hidden w-full pb-1 scrollbar-hide snap-x snap-proximity"
                >
                    {processedTrips.length > 0 ? (
                        <>
                            {processedTrips.map((trip) => (
                                <TripCard
                                    key={trip.id}
                                    trip={trip}
                                    onClick={() => onTripClick(trip)}
                                    sectionType={sectionType}
                                    onDragStart={onDragStart}
                                />
                            ))}
                            <NewPlanCard onClick={onNewPlan} />
                        </>
                    ) : (
                        <button
                            type="button"
                            onClick={hasActiveFilters ? clearFilters : onNewPlan}
                            className="flex w-full min-h-[168px] flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-(--color-new-plan-dashed) bg-(--color-bg-primary)/45 px-6 py-8 text-center transition-colors hover:border-(--color-primary-blue-light) hover:bg-(--color-bg-card)/60 cursor-pointer"
                        >
                            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-(--color-border-primary) bg-(--color-bg-card) text-(--color-primary-blue-light)">
                                <i
                                    className={`fi ${hasActiveFilters ? "fi-rr-rotate-left" : "fi-rr-plus"} flex items-center text-base`}
                                    aria-hidden="true"
                                />
                            </span>
                            <span className="text-sm font-medium text-(--color-text-primary)">
                                {hasActiveFilters ? "No matching trips" : `Add a trip to ${title}`}
                            </span>
                            <span className="text-xs text-(--color-text-muted) max-w-xs">
                                {hasActiveFilters
                                    ? "Click to clear active filters and show all trips in this section."
                                    : "Create a new plan or drag an existing trip card into this section."}
                            </span>
                        </button>
                    )}
                </div>

                {isDragOver && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                        <span className="rounded-full border border-(--color-primary-blue-light)/40 bg-(--color-bg-primary)/90 px-3.5 py-1.5 text-xs font-semibold text-(--color-primary-blue-light) backdrop-blur-sm">
                            Move to {title}
                        </span>
                    </div>
                )}

                {processedTrips.length > 2 && (
                    <>
                        <button
                            type="button"
                            onClick={() => scrollRail(-1)}
                            aria-label={`Scroll ${title} left`}
                            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-(--color-border-primary) bg-(--color-bg-primary)/85 text-(--color-text-primary) backdrop-blur-sm opacity-0 transition-opacity group-hover/rail:opacity-100 focus-visible:opacity-100 cursor-pointer"
                        >
                            <i className="fi fi-rr-angle-small-left flex items-center" aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollRail(1)}
                            aria-label={`Scroll ${title} right`}
                            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-(--color-border-primary) bg-(--color-bg-primary)/85 text-(--color-text-primary) backdrop-blur-sm opacity-0 transition-opacity group-hover/rail:opacity-100 focus-visible:opacity-100 cursor-pointer"
                        >
                            <i className="fi fi-rr-angle-small-right flex items-center" aria-hidden="true" />
                        </button>
                    </>
                )}
            </div>
        </section>
    );
}
