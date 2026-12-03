import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BrandLogo from "./BrandLogo";

export default function NavBar({ onLoginClick, onSignupClick, isOnline = true, pendingCount = 0 }) {
    const { pathname } = useLocation();
    const { user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const isHome = pathname === "/";
    const isAbout = pathname.startsWith("/about");
    const isDashboard = pathname.startsWith("/dashboard");
    const isProfile = pathname.startsWith("/profile");

    const showProfile = !!user;
    const userName = user?.name || user?.fullname || "Traveler";
    const userInitials = userName
        .split(/\s+/)
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

    const getDesktopLinkClass = (isActive) =>
        `no-underline rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
            isActive
                ? "text-(--color-text-primary) bg-(--color-white-alpha-10)"
                : "text-(--color-text-secondary) hover:text-(--color-text-primary) hover:bg-(--color-white-alpha-10)"
        }`;

    const getMobileLinkClass = (isActive) =>
        `no-underline rounded-lg px-3 py-2.5 text-sm font-medium transition-colors w-full flex items-center ${
            isActive
                ? "text-(--color-text-primary) bg-(--color-white-alpha-10)"
                : "text-(--color-text-secondary) hover:text-(--color-text-primary) hover:bg-(--color-white-alpha-10)"
        }`;

    return (
        <header className="sticky top-0 z-40 w-full border-b border-(--color-border-secondary) bg-(--color-bg-overlay) backdrop-blur-md">
            <nav aria-label="Primary" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
                <div className="flex h-16 items-center justify-between gap-4">
                    {/* Brand */}
                    <Link
                        to="/"
                        className="shrink-0 no-underline rounded-lg focus-visible:outline-offset-4"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <BrandLogo />
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-1">
                        <Link to="/" className={getDesktopLinkClass(isHome)}>
                            Home
                        </Link>
                        <a
                            href={isHome ? "#features" : "/#features"}
                            className={getDesktopLinkClass(false)}
                        >
                            Features
                        </a>
                        <Link to="/about" className={getDesktopLinkClass(isAbout)}>
                            About
                        </Link>
                        {user && (
                            <Link to="/dashboard" className={getDesktopLinkClass(isDashboard)}>
                                Trips
                            </Link>
                        )}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-2.5 shrink-0">
                        {!isOnline && (
                            <div
                                id="navbar-offline-badge"
                                className="flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/12 px-2.5 py-1 text-xs font-medium text-amber-300 tabular-nums"
                            >
                                <i className="fi fi-rr-wifi-slash flex items-center text-[11px]" aria-hidden="true" />
                                <span>Offline{pendingCount > 0 ? ` · ${pendingCount}` : ""}</span>
                            </div>
                        )}

                        {showProfile ? (
                            <Link
                                to="/profile"
                                className={`inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium no-underline transition-colors ${
                                    isProfile
                                        ? "bg-(--color-white-alpha-10) text-(--color-text-primary)"
                                        : "text-(--color-text-secondary) hover:bg-(--color-white-alpha-10) hover:text-(--color-text-primary)"
                                }`}
                                aria-label={`Profile for ${userName}`}
                            >
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--color-primary-blue) text-xs font-semibold text-white">
                                    {userInitials}
                                </span>
                                <span className="max-w-[120px] truncate">{userName.split(/\s+/)[0]}</span>
                            </Link>
                        ) : (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={onLoginClick}
                                    className="rounded-lg px-3.5 py-1.5 text-sm font-medium text-(--color-text-secondary) transition-colors hover:bg-(--color-white-alpha-10) hover:text-(--color-text-primary) cursor-pointer"
                                >
                                    Log in
                                </button>
                                <button
                                    type="button"
                                    onClick={onSignupClick}
                                    className="rounded-lg bg-(--color-primary-blue) px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-(--color-primary-blue-hover) cursor-pointer"
                                >
                                    Sign up
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Controls */}
                    <div className="flex md:hidden items-center gap-2">
                        {!isOnline && (
                            <span
                                className="inline-flex items-center gap-1 rounded-full border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 text-[11px] font-medium text-amber-300"
                                title="Offline"
                            >
                                <i className="fi fi-rr-wifi-slash flex items-center text-[10px]" aria-hidden="true" />
                                Offline
                            </span>
                        )}
                        <button
                            type="button"
                            aria-label="Toggle navigation menu"
                            aria-expanded={isMobileMenuOpen}
                            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-(--color-text-primary) hover:bg-(--color-white-alpha-10) transition-colors cursor-pointer"
                        >
                            {isMobileMenuOpen ? (
                                <i className="fi fi-rr-cross flex items-center text-sm" aria-hidden="true" />
                            ) : (
                                <i className="fi fi-rr-menu-burger flex items-center text-base" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden border-t border-(--color-border-secondary) py-3 flex flex-col gap-1 animate-fade-in">
                        <Link to="/" className={getMobileLinkClass(isHome)} onClick={() => setIsMobileMenuOpen(false)}>
                            Home
                        </Link>
                        <a
                            href={isHome ? "#features" : "/#features"}
                            className={getMobileLinkClass(false)}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Features
                        </a>
                        <Link to="/about" className={getMobileLinkClass(isAbout)} onClick={() => setIsMobileMenuOpen(false)}>
                            About
                        </Link>
                        {user && (
                            <Link to="/dashboard" className={getMobileLinkClass(isDashboard)} onClick={() => setIsMobileMenuOpen(false)}>
                                Trips
                            </Link>
                        )}

                        <div className="mt-2 border-t border-(--color-border-secondary) pt-3">
                            {showProfile ? (
                                <Link
                                    to="/profile"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-(--color-text-primary) no-underline hover:bg-(--color-white-alpha-10)"
                                >
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-(--color-primary-blue) text-xs font-semibold text-white">
                                        {userInitials}
                                    </span>
                                    <span className="truncate">{userName}</span>
                                </Link>
                            ) : (
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsMobileMenuOpen(false);
                                            onLoginClick?.();
                                        }}
                                        className="rounded-lg border border-(--color-border-primary) bg-transparent py-2 text-sm font-medium text-(--color-text-primary) hover:bg-(--color-white-alpha-10) cursor-pointer"
                                    >
                                        Log in
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsMobileMenuOpen(false);
                                            onSignupClick?.();
                                        }}
                                        className="rounded-lg bg-(--color-primary-blue) py-2 text-sm font-medium text-white hover:bg-(--color-primary-blue-hover) cursor-pointer"
                                    >
                                        Sign up
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
