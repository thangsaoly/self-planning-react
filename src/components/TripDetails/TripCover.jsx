import { FALLBACK_TRIP_IMAGE, getTravelTypeMeta } from "../../utils/travelTypes";

export default function TripCover({ trip, formData }) {
    const typeMeta = getTravelTypeMeta(formData.travelType || trip.typeClass || trip.type);

    return (
        <div className="relative h-60 sm:h-72 w-full overflow-visible bg-(--color-bg-secondary)">
            <div className="h-full w-full overflow-hidden">
                <img
                    src={formData.image || trip.image || FALLBACK_TRIP_IMAGE}
                    alt={formData.name || trip.name}
                    onError={(e) => {
                        e.currentTarget.src = FALLBACK_TRIP_IMAGE;
                    }}
                    className="h-full w-full object-cover"
                />
                <div className="scrim-hero" />
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 relative">
                <div className="absolute -top-8 left-4 sm:left-6 lg:left-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) text-(--color-primary-blue-light) shadow-(--shadow-md)">
                    <i className={`fi ${typeMeta.icon} text-2xl`} aria-hidden="true" />
                </div>
            </div>
        </div>
    );
}
