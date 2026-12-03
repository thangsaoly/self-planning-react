import { useState } from "react";
import AuthModal from "../components/AuthModal";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const CREATORS = [
    {
        initials: "TS",
        name: "Thang Saoly",
        role: "Lead Full-Stack Developer & AI Integration",
        contribution: "Built the React workspace, Express & SQLite backend, offline sync, and Pisey assistant.",
        tint: "bg-[#2563EB]/20 text-[#93C5FD] border-[#2563EB]/35",
    },
    {
        initials: "TC",
        name: "Tiek Chhunhour",
        role: "Co-Creator & Early Design",
        contribution: "Co-created the original project foundation, early layouts, and the idea for an in-app travel assistant.",
        tint: "bg-[#F08057]/18 text-[#FDBA9E] border-[#F08057]/35",
    },
];

export default function AboutPage() {
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState("login");

    const openLogin = () => {
        setAuthMode("login");
        setIsAuthOpen(true);
    };
    const openSignup = () => {
        setAuthMode("signup");
        setIsAuthOpen(true);
    };

    return (
        <div className="min-h-screen flex flex-col bg-(--color-bg-primary) text-(--color-text-primary)">
            <NavBar onLoginClick={openLogin} onSignupClick={openSignup} />

            <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 flex flex-col gap-16">
                {/* Mission */}
                <section className="flex flex-col gap-4">
                    <h1 className="text-(length:--font-size-h1) font-bold tracking-[-0.025em] text-(--color-text-primary)">
                        About <span className="text-(--color-text-accent)">Self-Planning</span>
                    </h1>
                    <p className="text-base sm:text-lg leading-relaxed text-(--color-text-secondary) max-w-[62ch]">
                        Self-Planning Travel Planner started with a simple goal: replace the tangle of spreadsheets,
                        phone notes, and separate checklist apps that usually accumulate before every trip.
                    </p>
                    <p className="text-base leading-relaxed text-(--color-text-secondary) max-w-[62ch]">
                        Each journey lives on one calm sheet—day-by-day itinerary, booking references, transport notes,
                        Google Maps link, to-do list, packing checklist, and budget totals. Your trips stay cached
                        locally when you travel offline, and Pisey is quietly available whenever you want a quick
                        suggestion or cost check.
                    </p>
                </section>

                {/* Creators */}
                <section className="border-t border-(--color-border-secondary) pt-12">
                    <h2 className="text-(length:--font-size-h2) font-bold tracking-[-0.02em] text-(--color-text-primary)">
                        The people behind it
                    </h2>
                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {CREATORS.map((person) => (
                            <article
                                key={person.name}
                                className="flex flex-col gap-4 rounded-xl border border-(--color-border-primary) bg-(--color-bg-secondary) p-6"
                            >
                                <div className="flex items-center gap-4">
                                    <span
                                        aria-hidden="true"
                                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-sm font-bold tracking-wide ${person.tint}`}
                                    >
                                        {person.initials}
                                    </span>
                                    <div>
                                        <h3 className="text-base font-semibold text-(--color-text-primary)">
                                            {person.name}
                                        </h3>
                                        <p className="text-xs text-(--color-text-muted)">{person.role}</p>
                                    </div>
                                </div>
                                <p className="text-sm leading-relaxed text-(--color-text-secondary)">
                                    {person.contribution}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Contact & Project Links */}
                <section className="border-t border-(--color-border-secondary) pt-12">
                    <h2 className="text-(length:--font-size-h2) font-bold tracking-[-0.02em] text-(--color-text-primary)">
                        Get in touch
                    </h2>
                    <p className="mt-2 text-sm text-(--color-text-secondary)">
                        Questions, feedback, or bug reports—reach us through the channels below.
                    </p>

                    <div className="mt-6 divide-y divide-(--color-border-secondary) rounded-xl border border-(--color-border-primary) bg-(--color-bg-secondary)">
                        <a
                            href="https://github.com/thangsaoly/self-planning-react"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-4 px-5 py-4 no-underline transition-colors hover:bg-(--color-bg-card)"
                        >
                            <div className="flex items-center gap-3.5">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--color-border-primary) bg-(--color-bg-primary) text-(--color-text-primary)">
                                    <i className="fi fi-brands-github flex items-center text-base" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium text-(--color-text-primary)">GitHub Repository</p>
                                    <p className="text-xs text-(--color-text-muted)">github.com/thangsaoly/self-planning-react</p>
                                </div>
                            </div>
                            <i className="fi fi-rr-arrow-up-right-from-square text-xs text-(--color-text-muted)" aria-hidden="true" />
                        </a>

                        <a
                            href="https://web.facebook.com/profile.php?id=61595772407242"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-4 px-5 py-4 no-underline transition-colors hover:bg-(--color-bg-card)"
                        >
                            <div className="flex items-center gap-3.5">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--color-border-primary) bg-(--color-bg-primary) text-(--color-text-primary)">
                                    <i className="fi fi-brands-facebook flex items-center text-base" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium text-(--color-text-primary)">Facebook Page</p>
                                    <p className="text-xs text-(--color-text-muted)">Self-Planning Travel Planner updates</p>
                                </div>
                            </div>
                            <i className="fi fi-rr-arrow-up-right-from-square text-xs text-(--color-text-muted)" aria-hidden="true" />
                        </a>

                        <a
                            href="mailto:support@self-planning.com"
                            className="flex items-center justify-between gap-4 px-5 py-4 no-underline transition-colors hover:bg-(--color-bg-card)"
                        >
                            <div className="flex items-center gap-3.5">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-(--color-border-primary) bg-(--color-bg-primary) text-(--color-text-primary)">
                                    <i className="fi fi-rr-envelope flex items-center text-base" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-sm font-medium text-(--color-text-primary)">Email Support</p>
                                    <p className="text-xs text-(--color-text-muted)">support@self-planning.com</p>
                                </div>
                            </div>
                            <i className="fi fi-rr-arrow-right text-xs text-(--color-text-muted)" aria-hidden="true" />
                        </a>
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
