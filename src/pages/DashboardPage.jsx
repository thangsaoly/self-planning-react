import { useState, useEffect, useCallback } from "react";
import NewPlanModal from "../components/NewPlanModal";
import TripDetailModal from "../components/TripDetailModal";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";
import TripSection from "../components/dashboard/TripSection";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useOfflineSync } from "../hooks/useOfflineSync";
import * as tripService from "../services/tripService";

// ── Offline cache helpers ──────────────────────────────────────────────────
const CACHE_KEY = "trips_cache";

const saveCache = (data) => {
    try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
        /* storage full — silently ignore */
    }
};

const loadCache = () => {
    try {
        return JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    } catch {
        return null;
    }
};

// ── Temporary ID generator (used while offline) ────────────────────────────
const tempId = () => `temp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export default function DashboardPage() {
    const { addToast } = useToast();
    const { token, logout, user } = useAuth();

    // Cache-first hydration so returning users see their trips immediately
    const [cachedTripsAtMount] = useState(loadCache);
    const [visitingTrips, setVisitingTrips] = useState(cachedTripsAtMount?.visitingTrips || []);
    const [upcomingTrips, setUpcomingTrips] = useState(cachedTripsAtMount?.upcomingTrips || []);
    const [visitedTrips, setVisitedTrips] = useState(cachedTripsAtMount?.visitedTrips || []);
    const [isLoading, setIsLoading] = useState(true);

    const hasData =
        Boolean(cachedTripsAtMount) ||
        visitingTrips.length + upcomingTrips.length + visitedTrips.length > 0;

    const applyTripsState = useCallback((data) => {
        setVisitingTrips(data.visitingTrips || []);
        setUpcomingTrips(data.upcomingTrips || []);
        setVisitedTrips(data.visitedTrips || []);
        saveCache(data);
    }, []);

    const removeFromState = useCallback((id) => {
        setVisitingTrips((p) => p.filter((t) => t.id !== id));
        setUpcomingTrips((p) => p.filter((t) => t.id !== id));
        setVisitedTrips((p) => p.filter((t) => t.id !== id));
    }, []);

    const addToSection = useCallback((trip, section) => {
        if (section === "visiting") setVisitingTrips((p) => [...p, trip]);
        else if (section === "upcoming") setUpcomingTrips((p) => [...p, trip]);
        else if (section === "visited") setVisitedTrips((p) => [...p, trip]);
    }, []);

    const updateInSection = useCallback((trip, section) => {
        const updater = (prev) => prev.map((t) => (t.id === trip.id ? trip : t));
        if (section === "visiting") setVisitingTrips(updater);
        else if (section === "upcoming") setUpcomingTrips(updater);
        else if (section === "visited") setVisitedTrips(updater);
    }, []);

    const flushOperation = useCallback(
        async (operation) => {
            if (!token) return;
            const { type, payload, tempId: tid, section } = operation;

            if (type === "create") {
                const result = await tripService.createTrip(token, payload);
                if (!result.success) throw new Error(result.error);
                const newTrip = result.data;
                setVisitingTrips((p) => p.map((t) => (t.id === tid ? newTrip : t)));
                setUpcomingTrips((p) => p.map((t) => (t.id === tid ? newTrip : t)));
                setVisitedTrips((p) => p.map((t) => (t.id === tid ? newTrip : t)));
                addToast(`Synced "${newTrip.name}" to server`, "success");
            } else if (type === "update") {
                const result = await tripService.updateTrip(token, payload.id, payload);
                if (!result.success) throw new Error(result.error);
                updateInSection(result.data, section);
            } else if (type === "delete") {
                const result = await tripService.deleteTrip(token, payload.id);
                if (!result.success && !result.error?.includes("not found")) {
                    throw new Error(result.error);
                }
            }
        },
        [token, addToast, updateInSection]
    );

    const { isOnline, pendingCount, queueOperation } = useOfflineSync(flushOperation);

    const fetchTrips = useCallback(async () => {
        if (!token) return;
        setIsLoading(true);
        if (!isOnline) {
            const cached = loadCache();
            if (cached) applyTripsState(cached);
            setIsLoading(false);
            return;
        }
        try {
            const result = await tripService.fetchTrips(token);
            if (result.unauthorized) {
                logout();
                addToast("Session expired, please log in again", "error");
                return;
            }
            if (result.success) {
                applyTripsState(result.data);
            } else {
                const cached = loadCache();
                if (cached) {
                    applyTripsState(cached);
                    addToast("Loaded trips from local cache", "info");
                } else {
                    addToast(result.error || "Failed to load trips", "error");
                }
            }
        } catch {
            const cached = loadCache();
            if (cached) {
                applyTripsState(cached);
                addToast("Loaded trips from local cache (network error)", "info");
            } else {
                addToast("Failed to load trips — no cache available", "error");
            }
        } finally {
            setIsLoading(false);
        }
    }, [token, isOnline, logout, addToast, applyTripsState]);

    const [isNewPlanOpen, setIsNewPlanOpen] = useState(false);
    const [targetSection, setTargetSection] = useState("upcoming");

    useEffect(() => {
        if (!token) {
            setVisitingTrips([]);
            setUpcomingTrips([]);
            setVisitedTrips([]);
            return;
        }
        fetchTrips();
    }, [token]);

    const [selectedTrip, setSelectedTrip] = useState(null);
    const [selectedSection, setSelectedSection] = useState(null);
    const [isTripDetailOpen, setIsTripDetailOpen] = useState(false);

    const handleNewPlanClick = (section) => {
        setTargetSection(section);
        setIsNewPlanOpen(true);
    };

    const handleTripClick = (trip, section) => {
        setSelectedTrip(trip);
        setSelectedSection(section);
        setIsTripDetailOpen(true);
    };

    const handleTripPartialUpdate = async (tripId, section, partialData) => {
        try {
            const result = await tripService.updateTrip(token, tripId, partialData);
            if (result.unauthorized) {
                logout();
                addToast("Session expired, please log in again", "error");
                return;
            }
            if (result.success) {
                const savedTrip = result.data;
                const updateList = (prev) => prev.map((t) => (t.id === savedTrip.id ? savedTrip : t));
                if (section === "visiting") setVisitingTrips(updateList);
                else if (section === "upcoming") setUpcomingTrips(updateList);
                else if (section === "visited") setVisitedTrips(updateList);
            } else {
                addToast(result.error || "Failed to update trip", "error");
            }
        } catch (error) {
            console.error("Partial update error:", error);
            addToast("Failed to update trip due to network error", "error");
        }
    };

    const handleTripUpdate = async (updatedTrip, oldSection, newSection) => {
        const payload = { ...updatedTrip, travelStatus: newSection };

        removeFromState(updatedTrip.id);
        addToSection({ ...updatedTrip, travelStatus: newSection }, newSection);

        if (!isOnline) {
            queueOperation({ type: "update", payload, section: newSection });
            addToast("Saved offline — will sync when reconnected", "info");
            return;
        }

        try {
            const result = await tripService.updateTrip(token, updatedTrip.id, payload);
            if (result.unauthorized) {
                logout();
                return;
            }
            if (result.success) {
                updateInSection(result.data, newSection);
                addToast("Trip updated", "success");
            } else {
                removeFromState(updatedTrip.id);
                addToSection(updatedTrip, oldSection);
                addToast(result.error || "Failed to update trip", "error");
            }
        } catch {
            removeFromState(updatedTrip.id);
            addToSection(updatedTrip, oldSection);
            addToast("Failed to update trip due to network error", "error");
        }
    };

    const handleTripDelete = async (trip, section) => {
        removeFromState(trip.id);

        if (!isOnline) {
            queueOperation({ type: "delete", payload: trip, section });
            addToast(`Deleted "${trip.name}" offline — will sync when reconnected`, "info");
            return;
        }

        try {
            const result = await tripService.deleteTrip(token, trip.id);
            if (result.unauthorized) {
                logout();
                return;
            }
            if (result.success) {
                addToast(`Deleted "${trip.name}"`, "info");
            } else {
                addToSection(trip, section);
                addToast(result.error || "Failed to delete trip", "error");
            }
        } catch {
            addToSection(trip, section);
            addToast("Failed to delete trip due to network error", "error");
        }
    };

    const handleDragStart = (e, trip, sourceSection) => {
        e.dataTransfer.setData("tripId", trip.id);
        e.dataTransfer.setData("sourceSection", sourceSection);
    };

    const handleDrop = async (e, dropSection) => {
        const tripId = e.dataTransfer.getData("tripId");
        const sourceSection = e.dataTransfer.getData("sourceSection");
        if (sourceSection === dropSection || !tripId) return;

        let tripToMove = null;
        if (sourceSection === "visiting") tripToMove = visitingTrips.find((t) => t.id === tripId);
        else if (sourceSection === "upcoming") tripToMove = upcomingTrips.find((t) => t.id === tripId);
        else if (sourceSection === "visited") tripToMove = visitedTrips.find((t) => t.id === tripId);
        if (!tripToMove) return;

        await handleTripUpdate(tripToMove, sourceSection, dropSection);
        if (isOnline) addToast(`Moved "${tripToMove.name}" to ${dropSection}`, "success");
    };

    const handleNewPlanSubmit = async (cardData, status) => {
        const tripData = {
            booking: { departure: null, arrival: null },
            transport: [],
            highlights: [],
            costs: [],
            ...cardData,
            travelStatus: status,
        };

        if (!isOnline) {
            const tid = tempId();
            const offlineTrip = { ...tripData, id: tid };
            addToSection(offlineTrip, status);
            queueOperation({ type: "create", payload: tripData, tempId: tid, section: status });
            addToast(`"${cardData.name}" saved offline — will sync when reconnected`, "info");
            return;
        }

        try {
            const result = await tripService.createTrip(token, tripData);
            if (result.unauthorized) {
                logout();
                return;
            }
            if (result.success) {
                addToSection(result.data, status);
                addToast(`Created plan for ${result.data.name}`, "success");
            } else {
                addToast(result.error || "Failed to create plan", "error");
            }
        } catch {
            addToast("Failed to create plan due to network error", "error");
        }
    };

    const hour = new Date().getHours();
    const dayPart = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
    const firstName = (user?.name || user?.fullname || "").trim().split(/\s+/)[0] || "traveler";
    const totalTrips = visitingTrips.length + upcomingTrips.length + visitedTrips.length;

    return (
        <div className="min-h-screen flex flex-col bg-(--color-bg-primary) text-(--color-text-primary)">
            <NavBar isOnline={isOnline} pendingCount={pendingCount} />

            <main className="flex-1">
                {/* Landscape Header Band — seamless fade into page ground (no hard divider) */}
                <section className="relative h-64 sm:h-72 w-full overflow-hidden">
                    <img
                        src="/img/hintersee.jpg"
                        alt="Alpine lake landscape"
                        className="h-full w-full object-cover object-center"
                    />
                    <div className="scrim-hero" />

                    <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-4 pb-7 sm:px-6 lg:px-10">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-sm font-semibold text-(--color-text-accent)">
                                    Good {dayPart}, {firstName}
                                </p>
                                <h1 className="mt-1 text-(length:--font-size-h1) font-bold tracking-[-0.025em] text-(--color-text-primary)">
                                    Your trips
                                </h1>
                                <p className="mt-1.5 text-xs sm:text-sm text-(--color-text-secondary) tabular-nums">
                                    {totalTrips === 0
                                        ? "No trips saved yet"
                                        : `${visitingTrips.length} visiting · ${upcomingTrips.length} upcoming · ${visitedTrips.length} visited`}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => handleNewPlanClick("upcoming")}
                                className="w-fit inline-flex items-center gap-2 rounded-xl bg-(--color-primary-blue) px-5 py-2.5 text-sm font-semibold text-white shadow-(--shadow-cta) transition-all duration-200 hover:bg-(--color-primary-blue-hover) active:scale-[0.98] cursor-pointer"
                            >
                                <i className="fi fi-rr-plus text-xs" aria-hidden="true" />
                                New trip
                            </button>
                        </div>
                    </div>
                </section>

                {/* Offline banner */}
                {!isOnline && (
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-5">
                        <div
                            id="offline-banner"
                            role="status"
                            className="flex items-center gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/12 px-4 py-2.5 text-sm text-amber-200"
                        >
                            <i className="fi fi-rr-wifi-slash text-sm text-amber-300" aria-hidden="true" />
                            <span>
                                Working offline.
                                {pendingCount > 0
                                    ? ` ${pendingCount} change${pendingCount > 1 ? "s" : ""} queued to sync when you reconnect.`
                                    : " Changes will sync automatically once you’re back online."}
                            </span>
                        </div>
                    </div>
                )}

                {/* Trip Sections */}
                <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
                    {isLoading && !hasData ? (
                        <div className="flex flex-col gap-6" aria-label="Loading trips">
                            {[0, 1].map((idx) => (
                                <div
                                    key={idx}
                                    className="rounded-2xl border border-(--color-border-secondary) bg-(--color-bg-secondary) p-6"
                                >
                                    <div className="skeleton h-6 w-40 rounded-md mb-5" />
                                    <div className="flex gap-5 overflow-hidden">
                                        <div className="skeleton h-60 w-[280px] shrink-0 rounded-xl" />
                                        <div className="skeleton h-60 w-[280px] shrink-0 rounded-xl hidden sm:block" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <>
                            <TripSection
                                iconClass="fi-rr-compass-alt"
                                title="Visiting"
                                trips={visitingTrips}
                                sectionType="visiting"
                                onNewPlan={() => handleNewPlanClick("visiting")}
                                onTripClick={(trip) => handleTripClick(trip, "visiting")}
                                onDragStart={handleDragStart}
                                onDrop={handleDrop}
                            />

                            <TripSection
                                iconClass="fi-rr-calendar"
                                title="Upcoming"
                                trips={upcomingTrips}
                                sectionType="upcoming"
                                onNewPlan={() => handleNewPlanClick("upcoming")}
                                onTripClick={(trip) => handleTripClick(trip, "upcoming")}
                                onDragStart={handleDragStart}
                                onDrop={handleDrop}
                            />

                            <TripSection
                                iconClass="fi-rr-check-circle"
                                title="Visited"
                                trips={visitedTrips}
                                sectionType="visited"
                                onNewPlan={() => handleNewPlanClick("visited")}
                                onTripClick={(trip) => handleTripClick(trip, "visited")}
                                onDragStart={handleDragStart}
                                onDrop={handleDrop}
                            />
                        </>
                    )}
                </div>
            </main>

            <NewPlanModal
                isOpen={isNewPlanOpen}
                onClose={() => setIsNewPlanOpen(false)}
                onSubmit={handleNewPlanSubmit}
                targetSection={targetSection}
            />

            <TripDetailModal
                isOpen={isTripDetailOpen}
                onClose={() => setIsTripDetailOpen(false)}
                trip={selectedTrip}
                section={selectedSection}
                onUpdate={handleTripUpdate}
                onPartialUpdate={handleTripPartialUpdate}
                onDelete={handleTripDelete}
            />

            <Footer />

            <ChatWidget />
        </div>
    );
}
