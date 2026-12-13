import { useNavigate } from "@tanstack/react-router";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { type Locale, locales } from "#/content/locales";
import {
	getStoredSoundEnabled,
	playSound,
	setStoredSoundEnabled,
} from "#/lib/sound";
import { getNextThemePreference } from "#/lib/theme";

import { CommandDock } from "./command-dock";
import { EditorialTabs, type PortfolioTabId } from "./editorial-tabs";
import { focusRing } from "./focus-ring";
import { LocaleProvider, useLocaleContent } from "./locale-context";
import { SocialLinksBar } from "./social-links-bar";
import {
	ExperienceTabPanel,
	ProjectsTabPanel,
	StackTabPanel,
} from "./tab-panels";
import { useTheme } from "./theme-provider";

const VALID_TABS: readonly PortfolioTabId[] = [
	"projects",
	"experience",
	"stack",
];

function isPortfolioTab(value: string | null): value is PortfolioTabId {
	return value !== null && (VALID_TABS as readonly string[]).includes(value);
}

type PortfolioHomeProps = {
	locale: Locale;
	initialTab?: PortfolioTabId;
};

export function PortfolioHome({
	locale,
	initialTab = "projects",
}: PortfolioHomeProps) {
	return (
		<LocaleProvider locale={locale}>
			<PortfolioHomeContent initialTab={initialTab} />
		</LocaleProvider>
	);
}

function PortfolioHomeContent({ initialTab }: { initialTab: PortfolioTabId }) {
	const { locale, portfolio, ui } = useLocaleContent();
	const { resolved, setPreference } = useTheme();
	const navigate = useNavigate();

	const [activeTab, setActiveTab] = useState<PortfolioTabId>(initialTab);
	const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
	const [soundEnabled, setSoundEnabled] = useState(true);
	const [isSearchOpen, setIsSearchOpen] = useState(false);
	const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

	// Hydrate stored sound preference & URL tab query param on client
	useEffect(() => {
		setSoundEnabled(getStoredSoundEnabled());
		const params = new URLSearchParams(window.location.search);
		const urlTab = params.get("tab");
		if (isPortfolioTab(urlTab)) {
			setActiveTab(urlTab);
		}
	}, []);

	const handleSelectTab = useCallback(
		(nextTab: PortfolioTabId) => {
			if (nextTab === activeTab) {
				return;
			}
			playSound("tab", soundEnabled);
			setHasSwitchedTab(true);
			setActiveTab(nextTab);

			if (typeof window !== "undefined") {
				const url = new URL(window.location.href);
				if (nextTab === "projects") {
					url.searchParams.delete("tab");
				} else {
					url.searchParams.set("tab", nextTab);
				}
				window.history.replaceState(null, "", url.toString());
			}
		},
		[activeTab, soundEnabled],
	);

	const handleToggleTheme = useCallback(() => {
		playSound("tap", soundEnabled);
		setPreference(getNextThemePreference(resolved));
	}, [resolved, setPreference, soundEnabled]);

	const handleToggleSound = useCallback(() => {
		setSoundEnabled((prev) => {
			const next = !prev;
			setStoredSoundEnabled(next);
			if (next) {
				playSound("tap", true);
			}
			return next;
		});
	}, []);

	const handleSwitchLocale = useCallback(
		(targetLocale?: Locale) => {
			const nextLocale: Locale =
				targetLocale ?? (locale === "es" ? "en" : "es");
			if (nextLocale === locale) {
				return;
			}
			playSound("tap", soundEnabled);
			navigate({
				to: "/$locale",
				params: { locale: nextLocale },
				search: activeTab === "projects" ? undefined : { tab: activeTab },
			});
		},
		[activeTab, locale, navigate, soundEnabled],
	);

	const handleCopyEmailShortcut = useCallback(() => {
		navigator.clipboard
			?.writeText(portfolio.links.email)
			.then(() => {
				playSound("copy", soundEnabled);
			})
			.catch(() => {
				window.location.href = `mailto:${portfolio.links.email}`;
			});
	}, [portfolio.links.email, soundEnabled]);

	// Global keyboard shortcuts (Cmd+K, 1-3, T, L, M, C, ?, Esc)
	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			const target = event.target as HTMLElement | null;
			const isTyping =
				target instanceof HTMLInputElement ||
				target instanceof HTMLTextAreaElement ||
				target?.isContentEditable;

			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setIsShortcutsOpen(false);
				setIsSearchOpen((prev) => {
					if (!prev) {
						playSound("open", soundEnabled);
					}
					return !prev;
				});
				return;
			}

			if (event.key === "Escape") {
				if (isSearchOpen) {
					setIsSearchOpen(false);
				} else if (isShortcutsOpen) {
					setIsShortcutsOpen(false);
				}
				return;
			}

			if (
				isTyping ||
				isSearchOpen ||
				event.metaKey ||
				event.ctrlKey ||
				event.altKey
			) {
				return;
			}

			if (event.key === "?") {
				event.preventDefault();
				setIsShortcutsOpen((prev) => !prev);
				return;
			}

			if (event.key === "1") {
				handleSelectTab("projects");
			} else if (event.key === "2") {
				handleSelectTab("experience");
			} else if (event.key === "3") {
				handleSelectTab("stack");
			} else if (event.key.toLowerCase() === "t") {
				handleToggleTheme();
			} else if (event.key.toLowerCase() === "l") {
				handleSwitchLocale();
			} else if (event.key.toLowerCase() === "m") {
				handleToggleSound();
			} else if (event.key.toLowerCase() === "c") {
				handleCopyEmailShortcut();
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		handleCopyEmailShortcut,
		handleSelectTab,
		handleSwitchLocale,
		handleToggleSound,
		handleToggleTheme,
		isSearchOpen,
		isShortcutsOpen,
		soundEnabled,
	]);

	// Split name into first name (bold display) and last name (subtle secondary)
	const [firstName, ...restNames] = portfolio.name.split(" ");
	const lastName = restNames.join(" ");

	const tabs = [
		{ id: "projects" as const, label: ui.tabs.projects },
		{ id: "experience" as const, label: ui.tabs.experience },
		{ id: "stack" as const, label: ui.tabs.stack },
	];

	const ThemeIcon = resolved === "dark" ? Sun : Moon;
	const SoundIcon = soundEnabled ? Volume2 : VolumeX;

	return (
		<div className="min-h-dvh">
			<a className="skip-link" href="#main-content">
				{ui.skipToContent}
			</a>

			{/* Minimal top-right controls: sound, theme, es / en */}
			<header className="fixed top-2 right-3 z-20 flex items-center gap-0.5 sm:top-3 sm:right-4">
				<button
					type="button"
					aria-pressed={soundEnabled}
					aria-label={
						soundEnabled ? ui.editorial.soundOn : ui.editorial.soundOff
					}
					title={soundEnabled ? ui.editorial.soundOn : ui.editorial.soundOff}
					onClick={handleToggleSound}
					className={`pressable inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-text-faint transition-colors hover:text-text-primary ${focusRing}`}
				>
					<SoundIcon aria-hidden className="size-[16px]" />
				</button>

				<button
					type="button"
					onClick={handleToggleTheme}
					aria-label={ui.theme.switchLabel(
						resolved === "dark" ? ui.theme.dark : ui.theme.light,
						resolved === "dark" ? ui.theme.light : ui.theme.dark,
					)}
					title={ui.theme.switchTitle(
						resolved === "dark" ? ui.theme.dark : ui.theme.light,
						resolved === "dark" ? ui.theme.light : ui.theme.dark,
					)}
					className={`pressable inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-text-faint transition-colors hover:text-text-primary ${focusRing}`}
				>
					<ThemeIcon
						key={resolved}
						aria-hidden
						className="icon-swap-in size-[16px]"
					/>
				</button>

				<nav aria-label={ui.a11y.language} className="flex items-center">
					{locales.map((loc) => {
						const isCurrent = loc === locale;
						return (
							<button
								key={loc}
								type="button"
								aria-current={isCurrent ? "page" : undefined}
								onClick={() => handleSwitchLocale(loc)}
								className={`pressable inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-[13.5px] transition-colors ${focusRing} ${
									isCurrent
										? "font-medium text-text-primary"
										: "font-normal text-text-faint hover:text-text-primary"
								}`}
							>
								{loc}
							</button>
						);
					})}
				</nav>
			</header>

			{/* Single centered editorial column (640px) */}
			<main id="main-content" className="essay-column pt-24 pb-32 sm:pt-28">
				{/* Identity */}
				<div>
					<p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
						<span className="font-medium text-[36px] leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-[40px]">
							{firstName}
						</span>
						{lastName ? (
							<span className="font-normal text-[18px] leading-[1.2] tracking-[-0.01em] text-text-faint sm:text-[20px]">
								{lastName}
							</span>
						) : null}
					</p>

					<p className="mt-3 font-medium text-[15px] leading-[1.4] tracking-[-0.01em] text-text-primary">
						{portfolio.headline.toLowerCase()}
					</p>

					<p className="mt-1 max-w-[54ch] text-[15px] leading-[1.52] text-text-muted">
						{portfolio.heroSubtitle}
					</p>
				</div>

				{/* Animated inline tabs */}
				<EditorialTabs
					tabs={tabs}
					activeTab={activeTab}
					ariaLabel={ui.tabs.ariaLabel}
					onSelect={handleSelectTab}
				/>

				{/* Active Tab Panel */}
				<div
					key={activeTab}
					id="portfolio-tabpanel"
					role="tabpanel"
					aria-labelledby={`tab-${activeTab}`}
					className={hasSwitchedTab ? "tab-panel-enter mt-6" : "mt-6"}
				>
					{activeTab === "projects" ? <ProjectsTabPanel /> : null}
					{activeTab === "experience" ? <ExperienceTabPanel /> : null}
					{activeTab === "stack" ? <StackTabPanel /> : null}
				</div>

				{/* Minimal Editorial Footer */}
				<footer className="mt-14">
					<SocialLinksBar onCopySound={() => playSound("copy", soundEnabled)} />

					<figure className="mt-7 border-l border-border-strong pl-3.5">
						<blockquote className="text-[13.5px] leading-[1.55] text-text-faint">
							“{ui.editorial.quote}”
						</blockquote>
						<figcaption className="mt-1.5 text-[12.5px] text-text-faint">
							– {ui.editorial.quoteAuthor}
						</figcaption>
					</figure>
				</footer>
			</main>

			<CommandDock
				locale={locale}
				activeTab={activeTab}
				soundEnabled={soundEnabled}
				isSearchOpen={isSearchOpen}
				isShortcutsOpen={isShortcutsOpen}
				onOpenSearch={() => {
					playSound("open", soundEnabled);
					setIsShortcutsOpen(false);
					setIsSearchOpen(true);
				}}
				onCloseSearch={() => setIsSearchOpen(false)}
				onOpenShortcuts={() => {
					playSound("open", soundEnabled);
					setIsSearchOpen(false);
					setIsShortcutsOpen(true);
				}}
				onCloseShortcuts={() => setIsShortcutsOpen(false)}
				onSelectTab={handleSelectTab}
				onCopyEmail={handleCopyEmailShortcut}
				onToggleTheme={handleToggleTheme}
				onSwitchLocale={() => handleSwitchLocale()}
				onToggleSound={handleToggleSound}
			/>
		</div>
	);
}
