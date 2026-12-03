import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import * as userService from "../services/userService";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function ProfilePage() {
    const { token, updateUser, logout } = useAuth();
    const { addToast } = useToast();
    const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        createdAt: "",
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isSavingProfile, setIsSavingProfile] = useState(false);
    const [isSavingPassword, setIsSavingPassword] = useState(false);

    const [editForm, setEditForm] = useState({
        fullname: "",
        email: "",
    });

    const [passwordForm, setPasswordForm] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    useEffect(() => {
        const fetchProfile = async () => {
            setIsLoading(true);
            const result = await userService.getProfile(token);
            if (result.unauthorized) {
                logout();
                addToast("Session expired, please log in again", "error");
                return;
            }
            if (result.success) {
                setProfile(result.data);
                setEditForm({
                    fullname: result.data.name,
                    email: result.data.email,
                });
            } else {
                addToast(result.error, "error");
            }
            setIsLoading(false);
        };

        if (token) {
            fetchProfile();
        }
    }, [token, addToast, logout]);

    useEffect(() => {
        if (!isLogoutConfirmOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === "Escape") setIsLogoutConfirmOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isLogoutConfirmOpen]);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setIsSavingProfile(true);
        const result = await userService.updateProfile(token, editForm);
        setIsSavingProfile(false);
        if (result.unauthorized) {
            logout();
            addToast("Session expired, please log in again", "error");
            return;
        }
        if (result.success) {
            addToast("Profile updated", "success");
            setProfile((prev) => ({ ...prev, name: result.data.name, email: result.data.email }));
            updateUser({ name: result.data.name, email: result.data.email });
        } else {
            addToast(result.error, "error");
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            addToast("New passwords do not match", "error");
            return;
        }
        if (passwordForm.newPassword.length < 6) {
            addToast("New password must be at least 6 characters", "error");
            return;
        }

        setIsSavingPassword(true);
        const result = await userService.changePassword(token, {
            oldPassword: passwordForm.oldPassword,
            newPassword: passwordForm.newPassword,
        });
        setIsSavingPassword(false);

        if (result.unauthorized) {
            logout();
            addToast("Session expired, please log in again", "error");
            return;
        }
        if (result.success) {
            addToast("Password updated", "success");
            setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
        } else {
            addToast(result.error, "error");
        }
    };

    const handleLogout = () => {
        setIsLogoutConfirmOpen(false);
        logout();
        addToast("Logged out", "info");
    };

    const initials = profile.name
        ? profile.name
              .split(/\s+/)
              .map((n) => n[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
        : "?";

    const memberSince = profile.createdAt
        ? new Date(profile.createdAt).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
          })
        : "—";

    const inputClass =
        "w-full rounded-lg border border-(--color-input-border) bg-(--color-input-bg) px-3.5 py-2.5 text-sm text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)";
    const labelClass = "text-xs font-medium text-(--color-text-secondary)";

    return (
        <div className="min-h-screen flex flex-col bg-(--color-bg-primary) text-(--color-text-primary)">
            <NavBar />

            <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                <div className="mb-8">
                    <h1 className="text-(length:--font-size-h1) font-bold tracking-[-0.025em] text-(--color-text-primary)">
                        Account settings
                    </h1>
                    <p className="mt-1 text-sm text-(--color-text-secondary)">
                        Manage your profile details and password.
                    </p>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        <div className="skeleton h-64 rounded-2xl border border-(--color-border-secondary)" />
                        <div className="md:col-span-2 flex flex-col gap-6">
                            <div className="skeleton h-56 rounded-2xl border border-(--color-border-secondary)" />
                            <div className="skeleton h-72 rounded-2xl border border-(--color-border-secondary)" />
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-start">
                        {/* Profile summary card */}
                        <aside className="rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) p-6 flex flex-col items-center text-center gap-4">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-(--color-primary-blue) text-2xl font-bold text-white shadow-(--shadow-sm)">
                                {initials}
                            </div>
                            <div className="min-w-0 w-full">
                                <h2 className="text-lg font-semibold text-(--color-text-primary) truncate">
                                    {profile.name}
                                </h2>
                                <p className="text-xs text-(--color-text-secondary) truncate mt-0.5">
                                    {profile.email}
                                </p>
                            </div>
                            <div className="w-full border-t border-(--color-border-secondary) pt-4 text-xs text-(--color-text-muted) tabular-nums">
                                Member since {memberSince}
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsLogoutConfirmOpen(true)}
                                className="w-full flex items-center justify-center gap-2 rounded-lg border border-rose-500/35 bg-rose-500/10 py-2 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/18 hover:border-rose-500/50 cursor-pointer"
                            >
                                <i className="fi fi-rr-sign-out-alt text-sm flex items-center" aria-hidden="true" />
                                Log out
                            </button>
                        </aside>

                        {/* Settings forms */}
                        <div className="md:col-span-2 flex flex-col gap-6">
                            <section className="rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) p-6">
                                <h2 className="text-base font-semibold text-(--color-text-primary) mb-4">
                                    Profile details
                                </h2>
                                <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="profile-fullname" className={labelClass}>
                                            Full name
                                        </label>
                                        <input
                                            id="profile-fullname"
                                            type="text"
                                            autoComplete="name"
                                            value={editForm.fullname}
                                            onChange={(e) => setEditForm({ ...editForm, fullname: e.target.value })}
                                            className={inputClass}
                                            required
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="profile-email" className={labelClass}>
                                            Email address
                                        </label>
                                        <input
                                            id="profile-email"
                                            type="email"
                                            autoComplete="email"
                                            value={editForm.email}
                                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                            className={inputClass}
                                            required
                                        />
                                    </div>
                                    <div className="pt-1 flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={isSavingProfile}
                                            className="rounded-lg bg-(--color-primary-blue) px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-(--color-primary-blue-hover) disabled:opacity-50 cursor-pointer"
                                        >
                                            {isSavingProfile ? "Saving…" : "Save changes"}
                                        </button>
                                    </div>
                                </form>
                            </section>

                            <section className="rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) p-6">
                                <h2 className="text-base font-semibold text-(--color-text-primary) mb-4">
                                    Change password
                                </h2>
                                <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="profile-old-password" className={labelClass}>
                                            Current password
                                        </label>
                                        <input
                                            id="profile-old-password"
                                            type="password"
                                            autoComplete="current-password"
                                            value={passwordForm.oldPassword}
                                            onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                                            className={inputClass}
                                            required
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="profile-new-password" className={labelClass}>
                                                New password
                                            </label>
                                            <input
                                                id="profile-new-password"
                                                type="password"
                                                autoComplete="new-password"
                                                value={passwordForm.newPassword}
                                                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                                className={inputClass}
                                                required
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1.5">
                                            <label htmlFor="profile-confirm-password" className={labelClass}>
                                                Confirm new password
                                            </label>
                                            <input
                                                id="profile-confirm-password"
                                                type="password"
                                                autoComplete="new-password"
                                                value={passwordForm.confirmPassword}
                                                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                                className={inputClass}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="pt-1 flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={isSavingPassword}
                                            className="rounded-lg bg-(--color-primary-blue) px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-(--color-primary-blue-hover) disabled:opacity-50 cursor-pointer"
                                        >
                                            {isSavingPassword ? "Updating…" : "Update password"}
                                        </button>
                                    </div>
                                </form>
                            </section>
                        </div>
                    </div>
                )}
            </main>

            <Footer />

            {isLogoutConfirmOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="logout-confirm-title"
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
                    onClick={() => setIsLogoutConfirmOpen(false)}
                >
                    <div
                        className="w-full max-w-sm rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) p-6 shadow-(--shadow-lg) animate-scale-up flex flex-col gap-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
                                <i className="fi fi-rr-sign-out-alt text-base flex items-center" aria-hidden="true" />
                            </span>
                            <h3 id="logout-confirm-title" className="text-base font-semibold text-(--color-text-primary)">
                                Log out of Self-Planning?
                            </h3>
                        </div>
                        <p className="text-sm text-(--color-text-secondary)">
                            You’ll need to sign back in to view and edit your saved trips.
                        </p>
                        <div className="flex justify-end gap-2.5 pt-2">
                            <button
                                type="button"
                                onClick={() => setIsLogoutConfirmOpen(false)}
                                className="rounded-lg border border-(--color-border-primary) px-4 py-2 text-xs font-medium text-(--color-text-secondary) hover:bg-(--color-bg-card) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-medium text-white hover:bg-rose-500 transition-colors cursor-pointer"
                            >
                                Log out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
