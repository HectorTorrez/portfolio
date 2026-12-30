import { useNavigate } from "@tanstack/react-router";
import { Monitor, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { type Locale, locales } from "#/content/locales";
import {
	getStoredSoundEnabled,
	playSound,
	setStoredSoundEnabled,
} from "#/lib/sound";
import { getNextThemePreference } from "#/lib/theme";

import { CommandDock } from "./command-dock";
import { FloatingNote } from "./floating-note";
import { focusRing } from "./focus-ring";
import {
	ExperienceSection,
	ProjectsSection,
	StackSection,
} from "./home-sections";
import { LocaleProvider, useLocaleContent } from "./locale-context";
import { isSectionId, type SectionId, sectionIds } from "./sections";
import { SocialLinksBar } from "./social-links-bar";
import { useTheme } from "./theme-provider";

const themeIcons = { light: Sun, dark: Moon, system: Monitor } as const;

function scrollToSection(id: SectionId, behavior: ScrollBehavior = "auto") {
	const section = document.getElementById(id);
	section?.scrollIntoView({ behavior });
	section?.focus({ preventScroll: true });
}

type PortfolioHomeProps = {
	locale: Locale;
};

export function PortfolioHome({ locale }: PortfolioHomeProps) {
	return (
		<LocaleProvider locale={locale}>
			<PortfolioHomeContent />
		</LocaleProvider>
	);
}

function PortfolioHomeContent() {
	const { locale, portfolio, ui } = useLocaleContent();
	const { preference, setPreference } = useTheme();
	const navigate = useNavigate();

	const [soundEnabled, setSoundEnabled] = useState(true);
	const [isSearchOpen, setIsSearchOpen] = useState(false);
	const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
	const [isNoteOpen, setIsNoteOpen] = useState(false);

	useEffect(() => {
		setSoundEnabled(getStoredSoundEnabled());
	}, []);

	// ?tab= keeps links from the old tabbed layout working
	useEffect(() => {
		if (window.location.hash) {
			return;
		}
		const legacyTab = new URLSearchParams(window.location.search).get("tab");
		if (isSectionId(legacyTab)) {
			scrollToSection(legacyTab, "instant");
		}
	}, []);

	const handleSelectSection = useCallback(
		(section: SectionId) => {
			playSound("tab", soundEnabled);
			scrollToSection(section);
		},
		[soundEnabled],
	);

	const handleToggleTheme = useCallback(() => {
		playSound("tap", soundEnabled);
		setPreference(getNextThemePreference(preference));
	}, [preference, setPreference, soundEnabled]);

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
				resetScroll: false,
			});
		},
		[locale, navigate, soundEnabled],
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

	const handleOpenNote = useCallback(() => {
		playSound("open", soundEnabled);
		setIsNoteOpen(true);
	}, [soundEnabled]);

	// Global keyboard shortcuts (Cmd+K, 1-3, T, L, M, C, N, ?, Esc)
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
				} else if (isNoteOpen) {
					setIsNoteOpen(false);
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

			const section = sectionIds[Number(event.key) - 1];
			if (section) {
				handleSelectSection(section);
			} else if (event.key.toLowerCase() === "t") {
				handleToggleTheme();
			} else if (event.key.toLowerCase() === "l") {
				handleSwitchLocale();
			} else if (event.key.toLowerCase() === "m") {
				handleToggleSound();
			} else if (event.key.toLowerCase() === "c") {
				handleCopyEmailShortcut();
			} else if (event.key.toLowerCase() === "n") {
				// Otherwise the "n" lands in the note that is about to take focus
				event.preventDefault();
				setIsShortcutsOpen(false);
				handleOpenNote();
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		handleCopyEmailShortcut,
		handleOpenNote,
		handleSelectSection,
		handleSwitchLocale,
		handleToggleSound,
		handleToggleTheme,
		isNoteOpen,
		isSearchOpen,
		isShortcutsOpen,
		soundEnabled,
	]);

	const ThemeIcon = themeIcons[preference];
	const themeLabel = ui.theme[preference];
	const nextThemeLabel = ui.theme[getNextThemePreference(preference)];
	const SoundIcon = soundEnabled ? Volume2 : VolumeX;

	return (
		<div className="min-h-dvh">
			<a className="skip-link" href="#main-content">
				{ui.skipToContent}
			</a>

			{/* Minimal top-right controls: sound, theme, es / en */}
			<header className="absolute top-2 right-3 z-20 flex items-center gap-0.5 sm:top-3 sm:right-4">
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
					aria-label={ui.theme.switchLabel(themeLabel, nextThemeLabel)}
					title={ui.theme.switchTitle(themeLabel, nextThemeLabel)}
					className={`pressable inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-text-faint transition-colors hover:text-text-primary ${focusRing}`}
				>
					<ThemeIcon
						key={preference}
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

			<main id="main-content" className="essay-column pt-24 pb-32 sm:pt-28">
				<h1 className="font-semibold text-[40px] leading-[1.05] tracking-[-0.035em] text-text-primary sm:text-[52px]">
					{portfolio.name}
				</h1>
				<p className="mt-5 max-w-[42ch] text-pretty text-[18px] leading-[1.45] tracking-[-0.01em] text-text-primary sm:text-[20px]">
					{portfolio.heroSubtitle}
				</p>
				<p className="mt-4 flex flex-wrap gap-x-4 gap-y-0.5 text-[14px] leading-[1.5] text-text-muted">
					<span>{portfolio.headline}</span>
					<span>{ui.editorial.availability}</span>
				</p>
				<div className="mt-4">
					<SocialLinksBar onCopySound={() => playSound("copy", soundEnabled)} />
				</div>

				<ProjectsSection />
				<ExperienceSection />
				<StackSection />
			</main>

			<FloatingNote
				isOpen={isNoteOpen}
				onOpen={handleOpenNote}
				onClose={() => setIsNoteOpen(false)}
			/>

			<CommandDock
				locale={locale}
				soundEnabled={soundEnabled}
				isSearchOpen={isSearchOpen}
				isShortcutsOpen={isShortcutsOpen}
				onCloseSearch={() => setIsSearchOpen(false)}
				onOpenNote={handleOpenNote}
				onCloseShortcuts={() => setIsShortcutsOpen(false)}
				onSelectSection={handleSelectSection}
				onCopyEmail={handleCopyEmailShortcut}
				onToggleTheme={handleToggleTheme}
				onSwitchLocale={() => handleSwitchLocale()}
				onToggleSound={handleToggleSound}
			/>
		</div>
	);
}
