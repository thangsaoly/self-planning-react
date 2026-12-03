import { useState, useEffect } from "react";
import TripCover from "./TripDetails/TripCover";
import TripMetaSection from "./TripDetails/TripMetaSection";
import ItinerarySection from "./TripDetails/ItinerarySection";
import BookingSection from "./TripDetails/BookingSection";
import TransportSection from "./TripDetails/TransportSection";
import GoogleMapsSection from "./TripDetails/GoogleMapsSection";
import TodoSection from "./TripDetails/TodoSection";
import HighlightsSection from "./TripDetails/HighlightsSection";
import PackingSection from "./TripDetails/PackingSection";
import CostsSection from "./TripDetails/CostsSection";
import {
    TRAVEL_TYPE_OPTIONS,
    TRAVEL_STATUS_OPTIONS,
    getTravelTypeMeta,
} from "../utils/travelTypes";

const TOC_ENTRIES = [
    { key: "itinerary", label: "Itinerary" },
    { key: "booking", label: "Booking" },
    { key: "transport", label: "Transport" },
    { key: "map", label: "Map" },
    { key: "todo", label: "To-Do List" },
    { key: "highlights", label: "Highlights" },
    { key: "packing", label: "Packing" },
    { key: "costs", label: "Costs" },
];

const getDefaultTripData = () => ({
    booking: {
        departure: "",
        arrival: "",
    },
    transport: [{ text: "" }],
    googleMapsLink: "",
    todos: [
        { task: "Book flights", isDone: false },
        { task: "Book accommodations", isDone: false },
        { task: "Research activities", isDone: false },
    ],
    highlights: ["Main attraction", "Local experience", "Must-try food"],
    packing: [
        { item: "Passport & documents", isPacked: false },
        { item: "Clothes", isPacked: false },
        { item: "Camera & charger", isPacked: false },
    ],
    costs: [
        { name: "Flights & Transit", amount: 0 },
        { name: "Accommodation", amount: 0 },
        { name: "Local Transport", amount: 0 },
        { name: "Food", amount: 0 },
        { name: "Activities", amount: 0 },
    ],
});

export default function TripDetailModal({
    isOpen,
    onClose,
    trip,
    section,
    onUpdate,
    onPartialUpdate,
    onDelete,
}) {
    const [formData, setFormData] = useState({
        name: "",
        image: "",
        startDate: "",
        endDate: "",
        travelStatus: "visiting",
        travelType: "",
    });

    const [days, setDays] = useState([
        { day: 1, activities: [{ title: "Visit destination", isDone: false }] },
    ]);

    const [booking, setBooking] = useState({ departure: "", arrival: "" });
    const [transport, setTransport] = useState([{ text: "" }]);
    const [googleMapsLink, setGoogleMapsLink] = useState("");
    const [todos, setTodos] = useState([]);
    const [todoNote, setTodoNote] = useState("");
    const [highlights, setHighlights] = useState([]);
    const [highlightNote, setHighlightNote] = useState("");
    const [packing, setPacking] = useState([]);
    const [packingNote, setPackingNote] = useState("");
    const [costs, setCosts] = useState([]);
    const [costNote, setCostNote] = useState("");

    const [isEditing, setIsEditing] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const [expanded, setExpanded] = useState({
        booking: true,
        transport: true,
        map: true,
        highlights: true,
        packing: true,
        costs: true,
        itinerary: true,
        todo: true,
    });

    const toggleSection = (key) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

    useEffect(() => {
        if (trip && isOpen) {
            const defaults = getDefaultTripData();

            setFormData({
                name: trip.name || "",
                image: trip.image || "",
                startDate: trip.startDate || "",
                endDate: trip.endDate || "",
                travelStatus: section || "visiting",
                travelType: trip.typeClass || trip.type || "",
            });

            if (trip.itinerary && trip.itinerary.length > 0) {
                setDays(trip.itinerary);
            } else {
                setDays([
                    {
                        day: 1,
                        activities: [{ title: `Explore ${trip.name || "destination"}`, isDone: false }],
                    },
                ]);
            }

            setBooking(trip.booking || defaults.booking);
            setTransport(trip.transport?.length ? trip.transport : defaults.transport);
            setGoogleMapsLink(trip.googleMapsLink || "");
            setTodos(trip.todos || defaults.todos);
            setTodoNote(trip.todoNote || "");
            setHighlights(trip.highlights || defaults.highlights);
            setHighlightNote(trip.highlightNote || "");
            setPacking(trip.packing || defaults.packing);
            setPackingNote(trip.packingNote || "");
            setCosts(trip.costs || defaults.costs);
            setCostNote(trip.costNote || "");

            setIsEditing(false);
            setShowDeleteConfirm(false);
        }
    }, [trip, section, isOpen]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                if (showDeleteConfirm) setShowDeleteConfirm(false);
                else if (isEditing) setIsEditing(false);
                else onClose();
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, isEditing, showDeleteConfirm, onClose]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Immutable itinerary handlers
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

    const toggleActivityDone = (dayIndex, activityIndex) => {
        const newDays = days.map((day, dIdx) => {
            if (dIdx !== dayIndex) return day;
            return {
                ...day,
                activities: day.activities.map((activity, aIdx) =>
                    aIdx === activityIndex ? { ...activity, isDone: !activity.isDone } : activity
                ),
            };
        });

        setDays(newDays);
        if (!isEditing) {
            onPartialUpdate(trip.id, section, { itinerary: newDays });
        }
    };

    const addActivity = (dayIndex) => {
        setDays((prev) =>
            prev.map((day, dIdx) =>
                dIdx !== dayIndex
                    ? day
                    : { ...day, activities: [...day.activities, { title: "", isDone: false }] }
            )
        );
    };

    const removeActivity = (dayIndex, activityIndex) => {
        setDays((prev) =>
            prev.map((day, dIdx) =>
                dIdx !== dayIndex
                    ? day
                    : { ...day, activities: day.activities.filter((_, aIdx) => aIdx !== activityIndex) }
            )
        );
    };

    const addDay = () => {
        setDays((prev) => [...prev, { day: prev.length + 1, activities: [{ title: "", isDone: false }] }]);
    };

    const removeDay = (dayIndex) => {
        if (days.length <= 1) return;
        setDays((prev) =>
            prev.filter((_, i) => i !== dayIndex).map((day, i) => ({ ...day, day: i + 1 }))
        );
    };

    // Todo handlers
    const toggleTodo = (index) => {
        setTodos((prev) => {
            const newTodos = prev.map((t, i) => (i === index ? { ...t, isDone: !t.isDone } : t));
            if (!isEditing) {
                onPartialUpdate(trip.id, section, { todos: newTodos });
            }
            return newTodos;
        });
    };

    const addTodo = () => setTodos((prev) => [...prev, { task: "", isDone: false }]);
    const updateTodo = (index, value) =>
        setTodos((prev) => prev.map((t, i) => (i === index ? { ...t, task: value } : t)));
    const removeTodo = (index) => setTodos((prev) => prev.filter((_, i) => i !== index));

    // Highlight handlers
    const addHighlight = () => setHighlights((prev) => [...prev, ""]);
    const updateHighlight = (index, value) =>
        setHighlights((prev) => prev.map((h, i) => (i === index ? value : h)));
    const removeHighlight = (index) => setHighlights((prev) => prev.filter((_, i) => i !== index));

    // Packing handlers
    const togglePacking = (index) => {
        setPacking((prev) => {
            const newPacking = prev.map((p, i) =>
                i === index ? { ...p, isPacked: !p.isPacked } : p
            );
            if (!isEditing) {
                onPartialUpdate(trip.id, section, { packing: newPacking });
            }
            return newPacking;
        });
    };

    const addPackingItem = () => setPacking((prev) => [...prev, { item: "", isPacked: false }]);
    const updatePackingItem = (index, value) =>
        setPacking((prev) => prev.map((p, i) => (i === index ? { ...p, item: value } : p)));
    const removePackingItem = (index) => setPacking((prev) => prev.filter((_, i) => i !== index));

    // Cost handlers
    const addCost = () => setCosts((prev) => [...prev, { name: "", amount: 0 }]);
    const updateCost = (index, field, value) => {
        setCosts((prev) =>
            prev.map((c, i) => {
                if (i !== index) return c;
                if (field !== "amount") return { ...c, [field]: value };
                return { ...c, amount: Math.max(0, parseFloat(value) || 0) };
            })
        );
    };
    const removeCost = (index) => setCosts((prev) => prev.filter((_, i) => i !== index));

    // Transport handlers
    const addTransport = () => setTransport((prev) => [...prev, { text: "" }]);
    const updateTransport = (index, value) =>
        setTransport((prev) => prev.map((t, i) => (i === index ? { text: value } : t)));
    const removeTransport = (index) => setTransport((prev) => prev.filter((_, i) => i !== index));

    const handleSave = () => {
        const updatedTrip = {
            ...trip,
            name: formData.name,
            type: formData.travelType,
            typeClass: formData.travelType,
            image: formData.image,
            startDate: formData.startDate,
            endDate: formData.endDate,
            itinerary: days,
            booking,
            transport,
            googleMapsLink,
            todos,
            todoNote,
            highlights,
            highlightNote,
            packing,
            packingNote,
            costs,
            costNote,
        };

        onUpdate(updatedTrip, section, formData.travelStatus);
        setIsEditing(false);
        onClose();
    };

    const confirmDelete = () => {
        onDelete(trip, section);
        setShowDeleteConfirm(false);
        onClose();
    };

    if (!isOpen || !trip) return null;

    const typeMeta = getTravelTypeMeta(formData.travelType || trip.typeClass || trip.type);

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${formData.name || trip.name} trip details`}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/75 animate-backdrop-in"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="relative h-full w-full overflow-y-auto bg-(--color-bg-primary) animate-sheet-in">
                {/* Sticky slim toolbar */}
                <div className="sticky top-0 z-[110] border-b border-(--color-border-secondary) bg-(--color-bg-overlay) backdrop-blur-md">
                    <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-10">
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close trip details"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--color-border-primary) bg-(--color-bg-secondary) text-(--color-text-secondary) transition-colors hover:bg-(--color-bg-card) hover:text-(--color-text-primary) cursor-pointer"
                        >
                            <i className="fi fi-rr-cross-small text-lg" aria-hidden="true" />
                        </button>

                        <span className="flex items-center gap-2 min-w-0">
                            <i className={`fi ${typeMeta.icon} text-sm text-(--color-primary-blue-light)`} aria-hidden="true" />
                            <span className="max-w-[260px] truncate text-sm font-semibold text-(--color-text-primary)">
                                {formData.name || trip.name}
                            </span>
                        </span>

                        <div className="flex-1" />

                        {showDeleteConfirm ? (
                            <div className="flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 animate-fade-in">
                                <span className="text-xs font-medium text-rose-200">Delete this trip?</span>
                                <button
                                    type="button"
                                    onClick={confirmDelete}
                                    className="rounded-md bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-500 transition-colors cursor-pointer"
                                >
                                    Delete
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="rounded-md px-2 py-1 text-xs font-medium text-(--color-text-secondary) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                                >
                                    Cancel
                                </button>
                            </div>
                        ) : !isEditing ? (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(true)}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-(--color-primary-blue) px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-(--color-primary-blue-hover) active:scale-[0.98] cursor-pointer"
                                >
                                    <i className="fi fi-rr-pencil text-[11px]" aria-hidden="true" />
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteConfirm(true)}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/20 cursor-pointer"
                                >
                                    <i className="fi fi-rr-trash text-[11px]" aria-hidden="true" />
                                    Delete
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="rounded-lg border border-(--color-border-primary) px-3.5 py-1.5 text-xs font-medium text-(--color-text-secondary) hover:bg-(--color-bg-card) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSave}
                                    className="rounded-lg bg-(--color-primary-blue) px-4 py-1.5 text-xs font-semibold text-white transition-all hover:bg-(--color-primary-blue-hover) active:scale-[0.98] cursor-pointer"
                                >
                                    Save changes
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <TripCover trip={trip} formData={formData} />

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-12">
                    <main className="py-10 pb-20">
                        <TripMetaSection
                            formData={formData}
                            isEditing={isEditing}
                            handleInputChange={handleInputChange}
                            travelStatusOptions={TRAVEL_STATUS_OPTIONS}
                            travelTypeOptions={TRAVEL_TYPE_OPTIONS}
                        />

                        <div id="trip-section-itinerary" className="scroll-mt-20">
                            <ItinerarySection
                                days={days}
                                isEditing={isEditing}
                                expanded={expanded.itinerary}
                                onToggle={() => toggleSection("itinerary")}
                                onActivityChange={handleActivityChange}
                                onToggleActivity={toggleActivityDone}
                                onAddActivity={addActivity}
                                onRemoveActivity={removeActivity}
                                onAddDay={addDay}
                                onRemoveDay={removeDay}
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <div id="trip-section-booking" className="scroll-mt-20">
                                <BookingSection
                                    booking={booking}
                                    isEditing={isEditing}
                                    expanded={expanded.booking}
                                    onToggle={() => toggleSection("booking")}
                                    onChange={setBooking}
                                />
                            </div>

                            <div id="trip-section-transport" className="scroll-mt-20">
                                <TransportSection
                                    transport={transport}
                                    isEditing={isEditing}
                                    expanded={expanded.transport}
                                    onToggle={() => toggleSection("transport")}
                                    onAdd={addTransport}
                                    onUpdate={updateTransport}
                                    onRemove={removeTransport}
                                />
                            </div>

                            <div id="trip-section-map" className="scroll-mt-20 md:col-span-2">
                                <GoogleMapsSection
                                    googleMapsLink={googleMapsLink}
                                    isEditing={isEditing}
                                    expanded={expanded.map}
                                    onToggle={() => toggleSection("map")}
                                    onChange={setGoogleMapsLink}
                                />
                            </div>

                            <div id="trip-section-todo" className="scroll-mt-20">
                                <TodoSection
                                    todos={todos}
                                    todoNote={todoNote}
                                    isEditing={isEditing}
                                    expanded={expanded.todo}
                                    onToggle={() => toggleSection("todo")}
                                    onToggleItem={toggleTodo}
                                    onAdd={addTodo}
                                    onUpdate={updateTodo}
                                    onRemove={removeTodo}
                                    onNoteChange={setTodoNote}
                                />
                            </div>

                            <div id="trip-section-highlights" className="scroll-mt-20">
                                <HighlightsSection
                                    highlights={highlights}
                                    highlightNote={highlightNote}
                                    isEditing={isEditing}
                                    expanded={expanded.highlights}
                                    onToggle={() => toggleSection("highlights")}
                                    onAdd={addHighlight}
                                    onUpdate={updateHighlight}
                                    onRemove={removeHighlight}
                                    onNoteChange={setHighlightNote}
                                />
                            </div>

                            <div id="trip-section-packing" className="scroll-mt-20 md:col-span-2">
                                <PackingSection
                                    packing={packing}
                                    packingNote={packingNote}
                                    isEditing={isEditing}
                                    expanded={expanded.packing}
                                    onToggle={() => toggleSection("packing")}
                                    onAdd={addPackingItem}
                                    onUpdate={updatePackingItem}
                                    onRemove={removePackingItem}
                                    onToggleItem={togglePacking}
                                    onNoteChange={setPackingNote}
                                />
                            </div>

                            <div id="trip-section-costs" className="scroll-mt-20 md:col-span-2">
                                <CostsSection
                                    costs={costs}
                                    costNote={costNote}
                                    isEditing={isEditing}
                                    expanded={expanded.costs}
                                    onToggle={() => toggleSection("costs")}
                                    onAdd={addCost}
                                    onUpdate={updateCost}
                                    onRemove={removeCost}
                                    onNoteChange={setCostNote}
                                />
                            </div>
                        </div>
                    </main>

                    <aside className="hidden xl:block">
                        <nav aria-label="Trip sections" className="sticky top-16 py-8">
                            <p className="mb-2.5 text-xs font-semibold text-(--color-text-muted)">
                                On this trip
                            </p>
                            <ul className="flex flex-col gap-0.5">
                                {TOC_ENTRIES.map((entry) => (
                                    <li key={entry.key}>
                                        <a
                                            href={`#trip-section-${entry.key}`}
                                            className="block rounded-md px-2 py-1.5 text-sm text-(--color-text-secondary) no-underline transition-colors hover:bg-(--color-white-alpha-10) hover:text-(--color-text-primary)"
                                        >
                                            {entry.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </aside>
                </div>
            </div>
        </div>
    );
}
