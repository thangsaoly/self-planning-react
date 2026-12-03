import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthModal from "../components/AuthModal";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import HeroTripCollage from "../components/HeroTripCollage";

const INITIAL_SAMPLE_ITINERARY = [
    {
        day: 1,
        theme: "bg-(--color-planner-day1-bg)",
        items: [
            { id: "d1-1", title: "Check in near Wat Bo", done: true },
            { id: "d1-2", title: "Buy Angkor 3-day pass", done: true },
            { id: "d1-3", title: "Sunset at Phnom Bakheng", done: false },
        ],
    },
    {
        day: 2,
        theme: "bg-(--color-planner-day2-bg)",
        items: [
            { id: "d2-1", title: "Angkor Wat sunrise walk", done: false },
            { id: "d2-2", title: "Bayon & Ta Prohm loop", done: false },
            { id: "d2-3", title: "Dinner along Kandal Village", done: false },
        ],
    },
];

const INITIAL_SAMPLE_PACKING = [
    { id: "p1", label: "Passport & booking confirmations", packed: true },
    { id: "p2", label: "Breathable walking shoes", packed: true },
    { id: "p3", label: "Sunscreen & refillable bottle", packed: true },
    { id: "p4", label: "Power bank & universal adapter", packed: false },
    { id: "p5", label: "Light rain shell", packed: false },
];

const SAMPLE_COSTS = [
    { name: "Flights & Bus", amount: 180, color: "#2563EB" },
    { name: "Accommodation", amount: 140, color: "#34D399" },
    { name: "Food & Coffee", amount: 65, color: "#F08057" },
    { name: "Temple Pass & Tuk-tuk", amount: 62, color: "#A78BFA" },
];

const CAPABILITIES = [
    {
        icon: "fi-rr-map-marker",
        title: "Organize trips by stage",
        body: "Keep Visiting, Upcoming, and Visited journeys cleanly separated—and drag trips between stages whenever plans shift.",
    },
    {
        icon: "fi-rr-list-check",
        title: "Checklists that save as you tap",
        body: "Tick off itinerary stops, pre-trip to-dos, and packing items directly without opening an edit form.",
    },
    {
        icon: "fi-rr-receipt",
        title: "Clear, automatic trip budgets",
        body: "Track transport, stays, food, and tickets in one table with an instant spending breakdown.",
    },
    {
        icon: "fi-rr-cloud-check",
        title: "Works offline, with Pisey on standby",
        body: "Trips stay cached locally when you lose signal and sync once you reconnect. Ask Pisey anytime for packing ideas or cost checks.",
    },
];

export default function LandingPage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState("login");

    const [activeTab, setActiveTab] = useState("itinerary");
    const [sampleDays, setSampleDays] = useState(INITIAL_SAMPLE_ITINERARY);
    const [samplePacking, setSamplePacking] = useState(INITIAL_SAMPLE_PACKING);

    const openLogin = () => {
        setAuthMode("login");
        setIsAuthOpen(true);
    };
    const openSignup = () => {
        setAuthMode("signup");
        setIsAuthOpen(true);
    };

    const handleGetStarted = () => {
        if (user) {
            navigate("/dashboard");
        } else {
            openSignup();
        }
    };

    const toggleSampleActivity = (dayNumber, itemId) => {
        setSampleDays((prev) =>
            prev.map((day) =>
                day.day !== dayNumber
                    ? day
                    : {
                          ...day,
                          items: day.items.map((item) =>
                              item.id === itemId ? { ...item, done: !item.done } : item
                          ),
                      }
            )
        );
    };

    const toggleSamplePacking = (itemId) => {
        setSamplePacking((prev) =>
            prev.map((item) => (item.id === itemId ? { ...item, packed: !item.packed } : item))
        );
    };

    const totalCost = SAMPLE_COSTS.reduce((sum, item) => sum + item.amount, 0);
    const packedCount = samplePacking.filter((p) => p.packed).length;
    const totalDoneItinerary = sampleDays.reduce(
        (sum, d) => sum + d.items.filter((i) => i.done).length,
        0
    );
    const totalItinerary = sampleDays.reduce((sum, d) => sum + d.items.length, 0);

    return (
        <div className="min-h-screen flex flex-col bg-(--color-bg-primary) text-(--color-text-primary)">
            <NavBar onLoginClick={openLogin} onSignupClick={openSignup} />

            <main className="flex-1">
                {/* Full-Viewport Hero — fills the first screen cleanly without peeking seams */}
                <section className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
                    <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                        <div className="flex flex-col items-start">
                            <h1 className="text-(length:--font-size-hero) font-bold tracking-[-0.03em] leading-[1.06] text-(--color-text-primary) max-w-[15ch]">
                                Every trip, organized in one{" "}
                                <span className="text-(--color-text-accent)">calm journal.</span>
                            </h1>
                            <p className="mt-6 max-w-[50ch] text-base sm:text-lg leading-relaxed text-(--color-text-secondary)">
                                Stop juggling spreadsheets, notes, and separate apps. Keep your day-by-day itinerary,
                                packing checklist, bookings, and travel budget together—ready even when you’re offline.
                            </p>

                            <div className="mt-9 flex flex-wrap items-center gap-3.5">
                                <button
                                    id="get-started"
                                    type="button"
                                    onClick={handleGetStarted}
                                    className="group inline-flex items-center gap-2.5 rounded-xl bg-(--color-primary-blue) px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-(--shadow-cta) transition-all duration-200 hover:bg-(--color-primary-blue-hover) active:scale-[0.98] cursor-pointer"
                                >
                                    <span>{user ? "Open my trips" : "Start planning"}</span>
                                    <i
                                        className="fi fi-rr-arrow-right text-xs transition-transform duration-200 group-hover:translate-x-0.5"
                                        aria-hidden="true"
                                    />
                                </button>
                                <a
                                    href="#features"
                                    className="inline-flex items-center gap-2 rounded-xl border border-(--color-border-primary) bg-(--color-bg-secondary) px-5 py-3.5 text-sm sm:text-[15px] font-medium text-(--color-text-primary) no-underline transition-all duration-200 hover:border-(--color-border-tertiary) hover:bg-(--color-bg-card) active:scale-[0.98]"
                                >
                                    Try a sample trip
                                </a>
                            </div>

                            <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px] text-(--color-text-muted)">
                                <span className="inline-flex items-center gap-2">
                                    <i className="fi fi-rr-wifi-slash text-xs" aria-hidden="true" />
                                    Offline-first local cache
                                </span>
                                <span className="hidden sm:inline" aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-2">
                                    <i className="fi fi-rr-comment-alt text-xs" aria-hidden="true" />
                                    Optional Pisey trip assistant
                                </span>
                            </p>
                        </div>

                        {/* Interactive high-res travel journal print collage */}
                        <div className="flex justify-center lg:justify-end">
                            <HeroTripCollage />
                        </div>
                    </div>
                </section>

                {/* Interactive Trip Sheet Showcase + Capability Index */}
                <section id="features" className="scroll-mt-16 bg-(--color-bg-secondary)/55">
                    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
                        <div className="max-w-2xl">
                            <h2 className="text-(length:--font-size-h2) font-bold tracking-[-0.025em] text-(--color-text-primary)">
                                One sheet for the whole journey
                            </h2>
                            <p className="mt-3 text-base leading-relaxed text-(--color-text-secondary) max-w-[56ch]">
                                Click through the sample trip below. Everything lives in one place so you can check
                                items off while packing or on the road.
                            </p>
                        </div>

                        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-start">
                            {/* Interactive Sample Trip Sheet */}
                            <div className="overflow-hidden rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) shadow-(--shadow-md)">
                                <div className="relative h-44 w-full overflow-hidden">
                                    <img
                                        src="/img/angkor-cambodia.jpg"
                                        alt="Angkor Wat at sunrise"
                                        className="h-full w-full object-cover"
                                    />
                                    <div className="scrim-cover" />
                                    <div className="absolute inset-x-6 bottom-4 flex flex-wrap items-end justify-between gap-2">
                                        <div>
                                            <div className="flex items-center gap-2.5">
                                                <h3 className="text-2xl font-bold tracking-[-0.02em] text-white">
                                                    Siem Reap
                                                </h3>
                                                <span className="rounded-md border border-white/20 bg-black/55 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-sm">
                                                    Sample trip
                                                </span>
                                            </div>
                                            <p className="mt-0.5 text-xs text-white/85 tabular-nums">
                                                Dec 12 – Dec 15 · Citytrip
                                            </p>
                                        </div>
                                        <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 text-xs font-medium text-white tabular-nums backdrop-blur-sm">
                                            ${totalCost} budgeted
                                        </span>
                                    </div>
                                </div>

                                {/* Tabs */}
                                <div
                                    role="tablist"
                                    aria-label="Sample trip sections"
                                    className="flex border-b border-(--color-border-secondary) px-6 pt-2 gap-1.5"
                                >
                                    {[
                                        { id: "itinerary", label: "Itinerary", count: `${totalDoneItinerary}/${totalItinerary}` },
                                        { id: "packing", label: "Packing", count: `${packedCount}/${samplePacking.length}` },
                                        { id: "budget", label: "Budget", count: `$${totalCost}` },
                                    ].map((tab) => {
                                        const selected = activeTab === tab.id;
                                        return (
                                            <button
                                                key={tab.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={selected}
                                                onClick={() => setActiveTab(tab.id)}
                                                className={`relative flex items-center gap-2 px-3 py-3 text-sm font-medium transition-colors cursor-pointer ${
                                                    selected
                                                        ? "text-(--color-text-primary)"
                                                        : "text-(--color-text-muted) hover:text-(--color-text-secondary)"
                                                }`}
                                            >
                                                <span>{tab.label}</span>
                                                <span className="rounded-full bg-(--color-white-alpha-10) px-2 py-0.5 text-[11px] tabular-nums text-(--color-text-secondary)">
                                                    {tab.count}
                                                </span>
                                                {selected && (
                                                    <span
                                                        aria-hidden="true"
                                                        className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-(--color-text-accent)"
                                                    />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Steady-height tab panel so switching tabs never causes layout jump */}
                                <div className="p-6 min-h-[304px]">
                                    {activeTab === "itinerary" && (
                                        <div key="itinerary" className="grid grid-cols-1 gap-4 sm:grid-cols-2 animate-tab-in">
                                            {sampleDays.map((day) => (
                                                <div
                                                    key={day.day}
                                                    className={`rounded-xl border border-(--color-border-secondary) p-4 ${day.theme}`}
                                                >
                                                    <span className="inline-block rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold text-(--color-text-primary)">
                                                        Day {day.day}
                                                    </span>
                                                    <ul className="mt-3 flex flex-col gap-2">
                                                        {day.items.map((item) => (
                                                            <li key={item.id}>
                                                                <label className="flex items-start gap-2.5 rounded-lg bg-black/22 p-2.5 text-sm cursor-pointer transition-colors hover:bg-black/32">
                                                                    <input
                                                                        type="checkbox"
                                                                        checked={item.done}
                                                                        onChange={() => toggleSampleActivity(day.day, item.id)}
                                                                        className="trip-check mt-0.5"
                                                                    />
                                                                    <span
                                                                        className={`leading-snug transition-colors ${
                                                                            item.done
                                                                                ? "line-through text-(--color-text-muted)"
                                                                                : "text-(--color-text-primary)"
                                                                        }`}
                                                                    >
                                                                        {item.title}
                                                                    </span>
                                                                </label>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {activeTab === "packing" && (
                                        <div key="packing" className="flex flex-col gap-3 animate-tab-in">
                                            <div className="flex items-center justify-between text-xs text-(--color-text-secondary) tabular-nums">
                                                <span>Packing progress</span>
                                                <span>
                                                    {packedCount} of {samplePacking.length} packed
                                                </span>
                                            </div>
                                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-(--color-bg-primary)">
                                                <div
                                                    className="h-full rounded-full bg-(--color-primary-blue) transition-all duration-300"
                                                    style={{ width: `${(packedCount / samplePacking.length) * 100}%` }}
                                                />
                                            </div>
                                            <ul className="mt-1 divide-y divide-(--color-border-secondary)">
                                                {samplePacking.map((item) => (
                                                    <li key={item.id}>
                                                        <label className="flex items-center gap-3 py-2.5 text-sm cursor-pointer transition-colors hover:text-white">
                                                            <input
                                                                type="checkbox"
                                                                checked={item.packed}
                                                                onChange={() => toggleSamplePacking(item.id)}
                                                                className="trip-check"
                                                            />
                                                            <span
                                                                className={
                                                                    item.packed
                                                                        ? "line-through text-(--color-text-muted)"
                                                                        : "text-(--color-text-primary)"
                                                                }
                                                            >
                                                                {item.label}
                                                            </span>
                                                        </label>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {activeTab === "budget" && (
                                        <div key="budget" className="flex flex-col gap-4 animate-tab-in">
                                            <div className="h-2.5 w-full overflow-hidden rounded-full flex bg-(--color-bg-primary)">
                                                {SAMPLE_COSTS.map((c) => (
                                                    <div
                                                        key={c.name}
                                                        style={{
                                                            width: `${(c.amount / totalCost) * 100}%`,
                                                            backgroundColor: c.color,
                                                        }}
                                                        title={`${c.name}: $${c.amount}`}
                                                    />
                                                ))}
                                            </div>
                                            <table className="w-full text-sm tabular-nums">
                                                <tbody className="divide-y divide-(--color-border-secondary)">
                                                    {SAMPLE_COSTS.map((c) => (
                                                        <tr key={c.name}>
                                                            <td className="py-3 flex items-center gap-2.5 text-(--color-text-secondary)">
                                                                <span
                                                                    className="h-2.5 w-2.5 rounded-full shrink-0"
                                                                    style={{ backgroundColor: c.color }}
                                                                />
                                                                {c.name}
                                                            </td>
                                                            <td className="py-3 text-right font-medium text-(--color-text-primary)">
                                                                ${c.amount}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    <tr className="font-semibold">
                                                        <td className="pt-3.5 text-(--color-text-primary)">Total estimate</td>
                                                        <td className="pt-3.5 text-right text-(--color-total-highlight)">
                                                            ${totalCost}
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Structured Capability Index */}
                            <div className="divide-y divide-(--color-border-secondary)">
                                {CAPABILITIES.map((cap) => (
                                    <div key={cap.title} className="flex items-start gap-4 py-6 first:pt-0 last:pb-0">
                                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--color-accent-border) bg-(--color-accent-subtle) text-(--color-text-accent)">
                                            <i className={`fi ${cap.icon} text-base`} aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h3 className="text-base font-semibold text-(--color-text-primary)">
                                                {cap.title}
                                            </h3>
                                            <p className="mt-1.5 text-sm leading-relaxed text-(--color-text-secondary)">
                                                {cap.body}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Calm Closing CTA Band */}
                <section>
                    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-(--color-text-primary)">
                                Ready to map out your next trip?
                            </h2>
                            <p className="mt-1.5 text-sm sm:text-base text-(--color-text-secondary)">
                                Create your account and set up your first itinerary, packing list, and budget in minutes.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleGetStarted}
                            className="group w-fit shrink-0 inline-flex items-center gap-2.5 rounded-xl bg-(--color-primary-blue) px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-(--shadow-cta) transition-all duration-200 hover:bg-(--color-primary-blue-hover) active:scale-[0.98] cursor-pointer"
                        >
                            <span>{user ? "Go to my trips" : "Create free account"}</span>
                            <i
                                className="fi fi-rr-arrow-right text-xs transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </section>
            </main>

            <Footer />

            <AuthModal
                isOpen={isAuthOpen}
                mode={authMode}
                onClose={() => setIsAuthOpen(false)}
                onSwitchMode={setAuthMode}
            />
        </div>
    );
}
