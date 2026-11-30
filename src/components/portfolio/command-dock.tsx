import { ArrowUpRight, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import type { Locale } from "#/content/locales";

import type { PortfolioTabId } from "./editorial-tabs";
import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";

type CommandItem = {
	id: string;
	group: "navigation" | "projects" | "actions";
	label: string;
	hint?: string;
	external?: boolean;
	keywords: string;
	onSelect: () => void;
};

type CommandDockProps = {
	locale: Locale;
	activeTab: PortfolioTabId;
	soundEnabled: boolean;
	isSearchOpen: boolean;
	isShortcutsOpen: boolean;
	onOpenSearch: () => void;
	onCloseSearch: () => void;
	onOpenShortcuts: () => void;
	onCloseShortcuts: () => void;
	onSelectTab: (tab: PortfolioTabId) => void;
	onCopyEmail: () => void;
	onToggleTheme: () => void;
	onSwitchLocale: () => void;
	onToggleSound: () => void;
};

export function CommandDock({
	activeTab,
	isSearchOpen,
	isShortcutsOpen,
	onOpenSearch,
	onCloseSearch,
	onOpenShortcuts,
	onCloseShortcuts,
	onSelectTab,
	onCopyEmail,
	onToggleTheme,
	onSwitchLocale,
	onToggleSound,
}: CommandDockProps) {
	const { portfolio, ui } = useLocaleContent();
	const [query, setQuery] = useState("");
	const [highlightedIndex, setHighlightedIndex] = useState(0);
	const inputRef = useRef<HTMLInputElement | null>(null);
	const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const navByKeyboardRef = useRef(false);

	const items = useMemo<CommandItem[]>(() => {
		const allProjects = [portfolio.featuredProject, ...portfolio.projects];
		return [
			{
				id: "tab-projects",
				group: "navigation",
				label: ui.tabs.projects,
				hint: activeTab === "projects" ? "●" : "1",
				keywords: "projects proyectos work trabajo",
				onSelect: () => onSelectTab("projects"),
			},
			{
				id: "tab-experience",
				group: "navigation",
				label: ui.tabs.experience,
				hint: activeTab === "experience" ? "●" : "2",
				keywords: "experience experiencia trabajo educacion formacion cv",
				onSelect: () => onSelectTab("experience"),
			},
			{
				id: "tab-stack",
				group: "navigation",
				label: ui.tabs.stack,
				hint: activeTab === "stack" ? "●" : "3",
				keywords: "stack skills habilidades tech react typescript node go",
				onSelect: () => onSelectTab("stack"),
			},
			...allProjects.map((project) => {
				const href = project.url ?? project.sources?.[0]?.href ?? "";
				return {
					id: `project-${project.slug}`,
					group: "projects" as const,
					label: project.name,
					hint: project.category,
					external: true,
					keywords: `${project.name} ${project.category} ${project.stack.join(" ")}`,
					onSelect: () => {
						if (href) {
							window.open(href, "_blank", "noopener,noreferrer");
						}
					},
				};
			}),
			{
				id: "action-email",
				group: "actions",
				label: ui.dock.actionCopyEmail,
				hint: "C",
				keywords: "email correo contacto copy copiar",
				onSelect: onCopyEmail,
			},
			{
				id: "action-theme",
				group: "actions",
				label: ui.dock.actionToggleTheme,
				hint: "T",
				keywords: "theme tema dark light oscuro claro",
				onSelect: onToggleTheme,
			},
			{
				id: "action-locale",
				group: "actions",
				label: ui.dock.actionSwitchLocale,
				hint: "L",
				keywords: "language idioma english spanish es en",
				onSelect: onSwitchLocale,
			},
			{
				id: "action-sound",
				group: "actions",
				label: ui.dock.actionToggleSound,
				hint: "M",
				keywords: "sound sonido audio mute silenciar",
				onSelect: onToggleSound,
			},
			{
				id: "action-resume",
				group: "actions",
				label: ui.dock.actionDownloadResume,
				external: true,
				keywords: "cv resume pdf curriculum",
				onSelect: () => {
					window.open(portfolio.links.resume, "_blank", "noopener,noreferrer");
				},
			},
			{
				id: "action-github",
				group: "actions",
				label: "GitHub",
				external: true,
				keywords: "github code codigo repos",
				onSelect: () => {
					window.open(portfolio.links.github, "_blank", "noopener,noreferrer");
				},
			},
			{
				id: "action-x",
				group: "actions",
				label: "X (@hectortorrez00)",
				external: true,
				keywords: "x twitter hectortorrez00 social",
				onSelect: () => {
					window.open(portfolio.links.x, "_blank", "noopener,noreferrer");
				},
			},
			{
				id: "action-linkedin",
				group: "actions",
				label: "LinkedIn",
				external: true,
				keywords: "linkedin profile perfil",
				onSelect: () => {
					window.open(
						portfolio.links.linkedIn,
						"_blank",
						"noopener,noreferrer",
					);
				},
			},
		];
	}, [
		activeTab,
		onCopyEmail,
		onSelectTab,
		onSwitchLocale,
		onToggleSound,
		onToggleTheme,
		portfolio,
		ui,
	]);

	const filtered = useMemo(() => {
		const trimmed = query.trim().toLowerCase();
		if (!trimmed) {
			return items;
		}
		return items.filter(
			(item) =>
				item.label.toLowerCase().includes(trimmed) ||
				item.keywords.toLowerCase().includes(trimmed),
		);
	}, [items, query]);

	useEffect(() => {
		if (isSearchOpen) {
			setQuery("");
			setHighlightedIndex(0);
			navByKeyboardRef.current = false;
			requestAnimationFrame(() => inputRef.current?.focus());
		}
	}, [isSearchOpen]);

	useEffect(() => {
		if (!isSearchOpen || !navByKeyboardRef.current) {
			return;
		}
		itemRefs.current[highlightedIndex]?.scrollIntoView({
			block: "nearest",
		});
	}, [highlightedIndex, isSearchOpen]);

	const handleRunItem = (item: CommandItem) => {
		onCloseSearch();
		item.onSelect();
	};

	const handlePaletteKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === "Escape") {
			event.preventDefault();
			onCloseSearch();
			return;
		}
		if (event.key === "ArrowDown") {
			event.preventDefault();
			navByKeyboardRef.current = true;
			setHighlightedIndex((prev) =>
				filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
			);
			return;
		}
		if (event.key === "ArrowUp") {
			event.preventDefault();
			navByKeyboardRef.current = true;
			setHighlightedIndex((prev) =>
				filtered.length === 0
					? 0
					: (prev - 1 + filtered.length) % filtered.length,
			);
			return;
		}
		if (event.key === "Enter" && filtered[highlightedIndex]) {
			event.preventDefault();
			handleRunItem(filtered[highlightedIndex]);
		}
	};

	const grouped = useMemo(() => {
		const groups: Array<{
			key: CommandItem["group"];
			title: string;
			entries: Array<{ item: CommandItem; flatIndex: number }>;
		}> = [
			{ key: "navigation", title: ui.dock.groupNavigation, entries: [] },
			{ key: "projects", title: ui.dock.groupProjects, entries: [] },
			{ key: "actions", title: ui.dock.groupActions, entries: [] },
		];

		filtered.forEach((item, flatIndex) => {
			const target = groups.find((g) => g.key === item.group);
			target?.entries.push({ item, flatIndex });
		});

		return groups.filter((g) => g.entries.length > 0);
	}, [filtered, ui.dock]);

	return (
		<>
			{/* Floating bottom frosted pill */}
			<fieldset className="glass-pill fixed bottom-5 left-1/2 z-30 m-0 flex -translate-x-1/2 items-center rounded-full border-0 p-1">
				<legend className="sr-only">{ui.dock.search}</legend>
				<button
					type="button"
					onClick={onOpenSearch}
					className={`pressable inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full px-4 text-[14px] text-text-muted transition-colors hover:text-text-primary ${focusRing}`}
				>
					<Search aria-hidden className="size-4 text-text-muted" />
					<span className="font-medium text-text-primary">
						{ui.dock.search}
					</span>
					<kbd className="rounded-md border border-border-strong/70 bg-surface-base/90 px-1.5 py-0.5 font-mono text-[12px] font-medium leading-none text-text-muted">
						⌘K
					</kbd>
				</button>

				<span aria-hidden className="h-4 w-px bg-border-strong/70" />

				<button
					type="button"
					onClick={onOpenShortcuts}
					aria-label={ui.dock.shortcuts}
					title={ui.dock.shortcuts}
					className={`pressable inline-flex size-10 cursor-pointer items-center justify-center rounded-full font-mono text-[13.5px] font-medium text-text-muted transition-colors hover:text-text-primary ${focusRing}`}
				>
					?
				</button>
			</fieldset>

			{/* Command Palette Modal */}
			{isSearchOpen ? (
				<div
					role="dialog"
					aria-modal="true"
					aria-label={ui.dock.search}
					className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
					onKeyDown={handlePaletteKeyDown}
				>
					<div
						aria-hidden
						className="modal-scrim fixed inset-0"
						onClick={onCloseSearch}
					/>
					<div className="glass-modal relative z-10 w-full max-w-[460px] overflow-hidden rounded-2xl">
						<div className="flex items-center gap-2.5 border-b border-border-subtle px-4 py-3">
							<Search aria-hidden className="size-4 shrink-0 text-text-faint" />
							<input
								ref={inputRef}
								type="text"
								value={query}
								onChange={(event) => {
									setQuery(event.target.value);
									setHighlightedIndex(0);
								}}
								placeholder={ui.dock.searchPlaceholder}
								className="w-full bg-transparent text-[14px] text-text-primary placeholder:text-text-faint focus:outline-none"
							/>
							<button
								type="button"
								onClick={onCloseSearch}
								aria-label={ui.a11y.closeMenu}
								className={`inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-text-faint hover:text-text-primary ${focusRing}`}
							>
								<X className="size-3.5" />
							</button>
						</div>

						<div className="max-h-[340px] overflow-y-auto p-2">
							{grouped.length === 0 ? (
								<p className="px-3 py-6 text-center text-[13.5px] text-text-faint">
									{ui.dock.noResults}
								</p>
							) : (
								grouped.map((group) => (
									<div key={group.key} className="mb-2 last:mb-0">
										<p className="px-2.5 py-1 text-[11px] font-medium tracking-wide text-text-faint uppercase">
											{group.title}
										</p>
										<ul>
											{group.entries.map(({ item, flatIndex }) => {
												const isActive = flatIndex === highlightedIndex;
												return (
													<li key={item.id}>
														<button
															ref={(el) => {
																itemRefs.current[flatIndex] = el;
															}}
															type="button"
															onMouseEnter={() => {
																navByKeyboardRef.current = false;
																setHighlightedIndex(flatIndex);
															}}
															onClick={() => handleRunItem(item)}
															className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition-colors ${
																isActive
																	? "bg-surface-hover text-text-primary"
																	: "text-text-muted"
															}`}
														>
															<span className="truncate font-medium">
																{item.label}
															</span>
															<span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11.5px] text-text-faint">
																{item.hint ? <span>{item.hint}</span> : null}
																{item.external ? (
																	<ArrowUpRight className="size-3" />
																) : null}
															</span>
														</button>
													</li>
												);
											})}
										</ul>
									</div>
								))
							)}
						</div>
					</div>
				</div>
			) : null}

			{/* Keyboard Shortcuts Modal */}
			{isShortcutsOpen ? (
				<div
					role="dialog"
					aria-modal="true"
					aria-label={ui.dock.shortcutsTitle}
					className="fixed inset-0 z-50 flex items-center justify-center px-4"
				>
					<div
						aria-hidden
						className="modal-scrim fixed inset-0"
						onClick={onCloseShortcuts}
					/>
					<div className="glass-modal relative z-10 w-full max-w-[360px] rounded-2xl p-5">
						<div className="mb-4 flex items-center justify-between">
							<h2 className="font-medium text-[15px] text-text-primary">
								{ui.dock.shortcutsTitle}
							</h2>
							<button
								type="button"
								onClick={onCloseShortcuts}
								aria-label={ui.a11y.closeMenu}
								className={`inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-text-faint hover:text-text-primary ${focusRing}`}
							>
								<X className="size-3.5" />
							</button>
						</div>

						<dl className="space-y-2.5 text-[13.5px]">
							{[
								{ label: ui.dock.shortcutSearch, keys: "⌘K" },
								{ label: ui.dock.shortcutTabs, keys: "1 – 3" },
								{ label: ui.dock.shortcutTheme, keys: "T" },
								{ label: ui.dock.shortcutLocale, keys: "L" },
								{ label: ui.dock.shortcutSound, keys: "M" },
								{ label: ui.dock.shortcutEmail, keys: "C" },
								{ label: ui.dock.shortcutHelp, keys: "?" },
							].map((row) => (
								<div
									key={row.keys}
									className="flex items-center justify-between gap-4"
								>
									<dt className="text-text-muted">{row.label}</dt>
									<dd className="m-0">
										<kbd className="rounded-md border border-border-subtle bg-surface-base px-1.5 py-0.5 font-mono text-[11.5px] text-text-primary">
											{row.keys}
										</kbd>
									</dd>
								</div>
							))}
						</dl>
					</div>
				</div>
			) : null}
		</>
	);
}
