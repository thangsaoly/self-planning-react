export default function ToastContainer({ toasts, removeToast }) {
    const getTypeStyles = (type) => {
        switch (type) {
            case "success":
                return {
                    iconBg: "bg-emerald-500/15 text-emerald-400",
                    progressBg: "bg-emerald-500/80",
                    iconClass: "fi fi-rr-check-circle",
                    label: "Saved",
                };
            case "error":
                return {
                    iconBg: "bg-rose-500/15 text-rose-400",
                    progressBg: "bg-rose-500/80",
                    iconClass: "fi fi-rr-cross-circle",
                    label: "Error",
                };
            case "warning":
                return {
                    iconBg: "bg-amber-500/15 text-amber-400",
                    progressBg: "bg-amber-500/80",
                    iconClass: "fi fi-rr-triangle-warning",
                    label: "Notice",
                };
            case "info":
            default:
                return {
                    iconBg: "bg-sky-500/15 text-sky-400",
                    progressBg: "bg-sky-500/80",
                    iconClass: "fi fi-rr-info",
                    label: "Info",
                };
        }
    };

    if (!toasts.length) return null;

    return (
        <div
            aria-live="polite"
            className="fixed top-20 right-4 sm:right-6 z-[9999] flex flex-col gap-2.5 pointer-events-none max-w-sm w-[calc(100vw-2rem)]"
        >
            {toasts.map((toast) => {
                const styles = getTypeStyles(toast.type);
                return (
                    <div
                        key={toast.id}
                        role="status"
                        className="relative overflow-hidden rounded-xl border border-(--color-border-primary) bg-(--color-bg-card)/95 text-(--color-text-primary) shadow-(--shadow-lg) backdrop-blur-md animate-fade-in pointer-events-auto"
                    >
                        <div className="flex items-start justify-between gap-3 p-3.5">
                            <div className="flex items-start gap-3 min-w-0">
                                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm ${styles.iconBg}`}>
                                    <i className={`${styles.iconClass} flex items-center justify-center`} aria-hidden="true" />
                                </span>
                                <div className="flex flex-col gap-0.5 min-w-0 pt-0.5">
                                    <p className="text-sm font-medium leading-snug text-(--color-text-primary)">
                                        {toast.message}
                                    </p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => removeToast(toast.id)}
                                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-(--color-text-muted) transition-colors hover:bg-(--color-white-alpha-10) hover:text-(--color-text-primary) cursor-pointer"
                                aria-label="Dismiss notification"
                            >
                                <i className="fi fi-rr-cross-small text-base flex items-center justify-center" aria-hidden="true" />
                            </button>
                        </div>
                        <div className="h-0.5 w-full bg-white/5">
                            <div className={`h-full ${styles.progressBg} animate-progress-bar`} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
