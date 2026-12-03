import { Link, useLocation } from "react-router-dom";
import BrandLogo from "./BrandLogo";

export default function Footer() {
    const { pathname } = useLocation();
    const isHome = pathname === "/";
    const featureHref = isHome ? "#features" : "/#features";

    return (
        <footer id="contact" className="w-full border-t border-(--color-border-secondary) bg-(--color-bg-primary)">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-10">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-col gap-2">
                        <Link to="/" className="w-fit no-underline">
                            <BrandLogo />
                        </Link>
                        <p className="text-sm text-(--color-text-muted) max-w-xs">
                            A personal travel journal and checklist for planning trips without scattered spreadsheets.
                        </p>
                    </div>

                    <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                        <Link
                            to="/"
                            className="text-(--color-text-secondary) no-underline hover:text-(--color-text-primary) transition-colors"
                        >
                            Home
                        </Link>
                        <a
                            href={featureHref}
                            className="text-(--color-text-secondary) no-underline hover:text-(--color-text-primary) transition-colors"
                        >
                            Features
                        </a>
                        <Link
                            to="/about"
                            className="text-(--color-text-secondary) no-underline hover:text-(--color-text-primary) transition-colors"
                        >
                            About
                        </Link>
                    </nav>

                    <div className="flex items-center gap-2">
                        <a
                            href="https://github.com/thangsaoly/self-planning-react"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Self-Planning Travel Planner on GitHub"
                            title="GitHub"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-(--color-border-primary) bg-(--color-bg-secondary) text-(--color-text-secondary) transition-colors hover:border-(--color-border-tertiary) hover:text-(--color-text-primary)"
                        >
                            <i className="fi fi-brands-github flex items-center text-base" aria-hidden="true" />
                        </a>
                        <a
                            href="https://web.facebook.com/profile.php?id=61595772407242"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Self-Planning Travel Planner on Facebook"
                            title="Facebook"
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-(--color-border-primary) bg-(--color-bg-secondary) text-(--color-text-secondary) transition-colors hover:border-(--color-border-tertiary) hover:text-(--color-text-primary)"
                        >
                            <i className="fi fi-brands-facebook flex items-center text-base" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className="mt-8 flex flex-col gap-1 border-t border-(--color-border-secondary) pt-6 text-xs text-(--color-text-muted) sm:flex-row sm:items-center sm:justify-between">
                    <p>© 2026 Self-Planning Travel Planner.</p>
                    <p>Built by Thang Saoly &amp; Tiek Chhunhour.</p>
                </div>
            </div>
        </footer>
    );
}
