export default function NewPlanCard({ onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Create a new trip plan"
            className="group snap-start shrink-0 flex w-[292px] min-h-[264px] flex-col items-center justify-center gap-2.5 rounded-xl border border-dashed border-(--color-new-plan-dashed) bg-(--color-bg-primary)/35 p-6 text-(--color-text-secondary) transition-all duration-200 hover:border-(--color-primary-blue-light) hover:bg-(--color-bg-card)/60 hover:text-(--color-text-primary) active:scale-[0.99] cursor-pointer"
        >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-(--color-border-primary) bg-(--color-bg-card) text-(--color-primary-blue-light) transition-transform duration-200 group-hover:scale-105">
                <i aria-hidden="true" className="fi fi-rr-plus text-base" />
            </span>
            <span className="text-sm font-medium">New trip</span>
        </button>
    );
}
