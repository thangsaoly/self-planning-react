import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BrandLogo from "./BrandLogo";

export default function AuthModal({ isOpen, mode, onClose, onSwitchMode }) {
    const navigate = useNavigate();
    const { login, signup } = useAuth();

    const [loginForm, setLoginForm] = useState({ email: "", password: "" });
    const [signupForm, setSignupForm] = useState({ fullname: "", email: "", password: "" });
    const [showLoginPassword, setShowLoginPassword] = useState(false);
    const [showSignupPassword, setShowSignupPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleLoginChange = (e) => {
        setLoginForm({ ...loginForm, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSignupChange = (e) => {
        setSignupForm({ ...signupForm, [e.target.name]: e.target.value });
        setError("");
    };

    const handleLoginSubmit = async (event) => {
        event.preventDefault();
        if (!loginForm.email || !loginForm.password) {
            setError("Enter both your email and password.");
            return;
        }
        setIsLoading(true);
        const result = await login(loginForm.email, loginForm.password);
        setIsLoading(false);
        if (result.success) {
            setLoginForm({ email: "", password: "" });
            onClose();
            navigate("/dashboard");
        } else {
            setError(result.error);
        }
    };

    const handleSignupSubmit = async (event) => {
        event.preventDefault();
        if (!signupForm.fullname || !signupForm.email || !signupForm.password) {
            setError("Complete all required fields to continue.");
            return;
        }
        if (signupForm.password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        setIsLoading(true);
        const result = await signup(signupForm.fullname, signupForm.email, signupForm.password);
        setIsLoading(false);
        if (result.success) {
            setSignupForm({ fullname: "", email: "", password: "" });
            onClose();
            navigate("/dashboard");
        } else {
            setError(result.error);
        }
    };

    const handleSwitchMode = (newMode) => {
        setError("");
        setShowLoginPassword(false);
        setShowSignupPassword(false);
        onSwitchMode(newMode);
    };

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        setError("");

        const loginResult = await login("google@example.com", "googlePassword123");
        if (loginResult.success) {
            setIsLoading(false);
            onClose();
            navigate("/dashboard");
        } else {
            const signupResult = await signup("Google User", "google@example.com", "googlePassword123");
            setIsLoading(false);
            if (signupResult.success) {
                onClose();
                navigate("/dashboard");
            } else {
                setError("Could not complete demo sign-in. Try email sign-up instead.");
            }
        }
    };

    const isLogin = mode === "login";

    const inputClasses =
        "w-full rounded-lg border border-(--color-input-border) bg-(--color-input-bg) py-2.5 pl-10 pr-10 text-sm text-(--color-text-primary) placeholder:text-(--color-input-placeholder) outline-none transition-colors focus:border-(--color-primary-blue-light)";
    const labelClasses = "mb-1.5 block text-xs font-medium text-(--color-text-secondary)";
    const iconClasses = "fi pointer-events-none absolute top-1/2 -translate-y-1/2 left-3.5 text-sm text-(--color-text-muted)";
    const btnPrimaryClasses =
        "w-full rounded-lg bg-(--color-primary-blue) py-2.5 text-sm font-semibold text-white transition-all hover:bg-(--color-primary-blue-hover) active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer";

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-backdrop-in"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-(--color-border-primary) bg-(--color-bg-secondary) shadow-(--shadow-lg) animate-scale-up lg:flex-row">
                {/* Close button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close authentication modal"
                    className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-(--color-text-muted) transition-colors hover:bg-(--color-white-alpha-10) hover:text-(--color-text-primary) cursor-pointer"
                >
                    <i className="fi fi-rr-cross-small flex items-center text-lg" aria-hidden="true" />
                </button>

                {/* Left product panel (desktop) */}
                <div className="hidden lg:flex w-80 shrink-0 flex-col justify-between border-r border-(--color-border-secondary) bg-(--color-bg-primary) p-8">
                    <div className="flex flex-col gap-6">
                        <BrandLogo />
                        <div className="flex flex-col gap-2">
                            <h2 className="text-xl font-semibold tracking-[-0.02em] text-(--color-text-primary)">
                                Every trip detail in one calm notebook.
                            </h2>
                            <p className="text-sm leading-relaxed text-(--color-text-secondary)">
                                Keep your day-by-day plans, packing list, bookings, and costs ready even when you go offline.
                            </p>
                        </div>
                    </div>

                    <ul className="flex flex-col gap-3 border-t border-(--color-border-secondary) pt-6 text-xs text-(--color-text-secondary)">
                        <li className="flex items-center gap-2.5">
                            <i className="fi fi-rr-list-check text-(--color-primary-blue-light) flex items-center" aria-hidden="true" />
                            <span>Interactive itineraries, to-dos, and packing lists</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <i className="fi fi-rr-receipt text-(--color-primary-blue-light) flex items-center" aria-hidden="true" />
                            <span>Simple categorized travel budget tracker</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <i className="fi fi-rr-cloud-check text-(--color-primary-blue-light) flex items-center" aria-hidden="true" />
                            <span>Local offline cache with automatic sync</span>
                        </li>
                    </ul>
                </div>

                {/* Right form panel */}
                <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                    <div className="mb-6 pr-8">
                        <h3 id="auth-modal-title" className="text-xl font-semibold tracking-[-0.02em] text-(--color-text-primary)">
                            {isLogin ? "Log in to your trips" : "Create your account"}
                        </h3>
                        <p className="mt-1 text-sm text-(--color-text-secondary)">
                            {isLogin
                                ? "Sign in to access your saved itineraries and checklists."
                                : "Start organizing your upcoming trips in minutes."}
                        </p>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="mb-4 flex items-center gap-2 rounded-lg border border-rose-500/35 bg-rose-500/12 px-3.5 py-2.5 text-sm text-rose-300"
                        >
                            <i className="fi fi-rr-exclamation flex items-center text-sm shrink-0" aria-hidden="true" />
                            <span>{error}</span>
                        </div>
                    )}

                    {isLogin ? (
                        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                            <div>
                                <label htmlFor="login-email" className={labelClasses}>
                                    Email address
                                </label>
                                <div className="relative">
                                    <i className={`${iconClasses} fi-rr-envelope`} aria-hidden="true" />
                                    <input
                                        type="email"
                                        id="login-email"
                                        name="email"
                                        autoComplete="email"
                                        value={loginForm.email}
                                        onChange={handleLoginChange}
                                        placeholder="you@example.com"
                                        className={inputClasses}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="login-password" className={labelClasses}>
                                    Password
                                </label>
                                <div className="relative">
                                    <i className={`${iconClasses} fi-rr-lock`} aria-hidden="true" />
                                    <input
                                        type={showLoginPassword ? "text" : "password"}
                                        id="login-password"
                                        name="password"
                                        autoComplete="current-password"
                                        value={loginForm.password}
                                        onChange={handleLoginChange}
                                        placeholder="Enter your password"
                                        className={inputClasses}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowLoginPassword((prev) => !prev)}
                                        className="absolute top-1/2 -translate-y-1/2 right-3 text-(--color-text-muted) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                                        aria-label={showLoginPassword ? "Hide password" : "Show password"}
                                    >
                                        <i className={`fi ${showLoginPassword ? "fi-rr-eye-crossed" : "fi-rr-eye"} text-sm`} aria-hidden="true" />
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className={`${btnPrimaryClasses} mt-1`} disabled={isLoading}>
                                {isLoading ? "Logging in…" : "Log in"}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleSignupSubmit} className="flex flex-col gap-4">
                            <div>
                                <label htmlFor="signup-fullname" className={labelClasses}>
                                    Full name
                                </label>
                                <div className="relative">
                                    <i className={`${iconClasses} fi-rr-user`} aria-hidden="true" />
                                    <input
                                        type="text"
                                        id="signup-fullname"
                                        name="fullname"
                                        autoComplete="name"
                                        value={signupForm.fullname}
                                        onChange={handleSignupChange}
                                        placeholder="Your name"
                                        className={inputClasses}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="signup-email" className={labelClasses}>
                                    Email address
                                </label>
                                <div className="relative">
                                    <i className={`${iconClasses} fi-rr-envelope`} aria-hidden="true" />
                                    <input
                                        type="email"
                                        id="signup-email"
                                        name="email"
                                        autoComplete="email"
                                        value={signupForm.email}
                                        onChange={handleSignupChange}
                                        placeholder="you@example.com"
                                        className={inputClasses}
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="signup-password" className={labelClasses}>
                                    Password
                                </label>
                                <div className="relative">
                                    <i className={`${iconClasses} fi-rr-lock`} aria-hidden="true" />
                                    <input
                                        type={showSignupPassword ? "text" : "password"}
                                        id="signup-password"
                                        name="password"
                                        autoComplete="new-password"
                                        value={signupForm.password}
                                        onChange={handleSignupChange}
                                        placeholder="At least 6 characters"
                                        className={inputClasses}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowSignupPassword((prev) => !prev)}
                                        className="absolute top-1/2 -translate-y-1/2 right-3 text-(--color-text-muted) hover:text-(--color-text-primary) transition-colors cursor-pointer"
                                        aria-label={showSignupPassword ? "Hide password" : "Show password"}
                                    >
                                        <i className={`fi ${showSignupPassword ? "fi-rr-eye-crossed" : "fi-rr-eye"} text-sm`} aria-hidden="true" />
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className={`${btnPrimaryClasses} mt-1`} disabled={isLoading}>
                                {isLoading ? "Creating account…" : "Create account"}
                            </button>
                        </form>
                    )}

                    <div className="my-5 flex items-center gap-3">
                        <div className="h-px flex-1 bg-(--color-border-secondary)" />
                        <span className="text-xs text-(--color-text-muted)">or</span>
                        <div className="h-px flex-1 bg-(--color-border-secondary)" />
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        disabled={isLoading}
                        className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-(--color-border-primary) bg-(--color-bg-card) py-2.5 text-sm font-medium text-(--color-text-primary) transition-colors hover:bg-(--color-bg-card-hover) disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                    >
                        <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continue with Google
                    </button>

                    <p className="mt-5 text-center text-sm text-(--color-text-secondary)">
                        {isLogin ? "New to Self-Planning?" : "Already have an account?"}{" "}
                        <button
                            type="button"
                            className="font-medium text-(--color-link-interactive) hover:underline cursor-pointer"
                            onClick={() => handleSwitchMode(isLogin ? "signup" : "login")}
                        >
                            {isLogin ? "Create an account" : "Log in"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}
