/**
 * Single source of truth for travel types, statuses, drawn icons, and badge tokens.
 */

export const TRAVEL_TYPE_OPTIONS = [
    { value: "Citytrip", label: "Citytrip" },
    { value: "Roadtrip", label: "Roadtrip" },
    { value: "Beach", label: "Beach" },
    { value: "Festival", label: "Festival" },
    { value: "Camping", label: "Camping" },
    { value: "Hiking", label: "Hiking" },
];

export const TRAVEL_STATUS_OPTIONS = [
    { value: "visiting", label: "Visiting" },
    { value: "upcoming", label: "Upcoming" },
    { value: "visited", label: "Visited" },
];

export const TRAVEL_TYPE_META = {
    Citytrip: {
        icon: "fi-rr-building",
        badgeClass: "bg-[#3B6FA8]/20 text-[#93C5FD] border-[#3B6FA8]/40",
        defaultImage: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1280&q=80",
    },
    Roadtrip: {
        icon: "fi-rr-car-side",
        badgeClass: "bg-[#7C5E99]/20 text-[#D8B4FE] border-[#7C5E99]/40",
        defaultImage: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1280&q=80",
    },
    Beach: {
        icon: "fi-rr-umbrella-beach",
        badgeClass: "bg-[#2F8F83]/20 text-[#7EE2D3] border-[#2F8F83]/40",
        defaultImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1280&q=80",
    },
    Festival: {
        icon: "fi-rr-music-alt",
        badgeClass: "bg-[#C25959]/20 text-[#FCA5A5] border-[#C25959]/40",
        defaultImage: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1280&q=80",
    },
    Camping: {
        icon: "fi-rr-camping",
        badgeClass: "bg-[#9E7245]/20 text-[#FCD39D] border-[#9E7245]/40",
        defaultImage: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1280&q=80",
    },
    Hiking: {
        icon: "fi-rr-mountains",
        badgeClass: "bg-[#4E8C42]/20 text-[#A7F3A0] border-[#4E8C42]/40",
        defaultImage: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=1280&q=80",
    },
};

export const FALLBACK_TRIP_IMAGE = "/img/angkor-cambodia.jpg";

export function getTravelTypeMeta(type) {
    return (
        TRAVEL_TYPE_META[type] || {
            icon: "fi-rr-plane-alt",
            badgeClass: "bg-(--color-primary-blue-subtle) text-(--color-primary-blue-lighter) border-(--color-primary-blue)/35",
            defaultImage: FALLBACK_TRIP_IMAGE,
        }
    );
}
