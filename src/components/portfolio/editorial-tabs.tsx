import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";

import { focusRing } from "./focus-ring";

export type PortfolioTabId = "projects" | "experience" | "stack";

export type PortfolioTabItem = {
	id: PortfolioTabId;
	label: string;
};

type EditorialTabsProps = {
	tabs: readonly PortfolioTabItem[];
	activeTab: PortfolioTabId;
	ariaLabel: string;
	onSelect: (tab: PortfolioTabId) => void;
};

export function EditorialTabs({
	tabs,
	activeTab,
	ariaLabel,
	onSelect,
}: EditorialTabsProps) {
	const listRef = useRef<HTMLDivElement | null>(null);
	const tabRefs = useRef<
		Partial<Record<PortfolioTabId, HTMLButtonElement | null>>
	>({});
	const [indicator, setIndicator] = useState<{
		left: number;
		width: number;
		ready: boolean;
		animated: boolean;
	}>({ left: 0, width: 0, ready: false, animated: false });

	const measure = useCallback(
		(animate: boolean) => {
			const listEl = listRef.current;
			const activeEl = tabRefs.current[activeTab];
			if (!listEl || !activeEl) {
				return;
			}
			const listRect = listEl.getBoundingClientRect();
			const tabRect = activeEl.getBoundingClientRect();
			setIndicator((prev) => ({
				left: tabRect.left - listRect.left,
				width: tabRect.width,
				ready: true,
				animated: animate && prev.ready,
			}));
		},
		[activeTab],
	);

	useLayoutEffect(() => {
		measure(true);
	}, [measure]);

	useEffect(() => {
		const handleResize = () => measure(false);
		window.addEventListener("resize", handleResize);

		let observer: ResizeObserver | null = null;
		if (typeof ResizeObserver !== "undefined" && listRef.current) {
			observer = new ResizeObserver(() => measure(false));
			observer.observe(listRef.current);
		}

		if (document.fonts?.ready) {
			document.fonts.ready.then(() => measure(false)).catch(() => {});
		}

		return () => {
			window.removeEventListener("resize", handleResize);
			observer?.disconnect();
		};
	}, [measure]);

	const handleKeyDown = (
		event: React.KeyboardEvent<HTMLButtonElement>,
		index: number,
	) => {
		let nextIndex: number | null = null;
		if (event.key === "ArrowRight") {
			nextIndex = (index + 1) % tabs.length;
		} else if (event.key === "ArrowLeft") {
			nextIndex = (index - 1 + tabs.length) % tabs.length;
		} else if (event.key === "Home") {
			nextIndex = 0;
		} else if (event.key === "End") {
			nextIndex = tabs.length - 1;
		}

		if (nextIndex !== null) {
			event.preventDefault();
			const nextTab = tabs[nextIndex];
			onSelect(nextTab.id);
			tabRefs.current[nextTab.id]?.focus();
		}
	};

	return (
		<nav aria-label={ariaLabel} className="mt-8">
			<div
				ref={listRef}
				role="tablist"
				aria-label={ariaLabel}
				aria-orientation="horizontal"
				className="relative flex items-center gap-6"
			>
				{tabs.map((tab, index) => {
					const isSelected = tab.id === activeTab;
					return (
						<button
							key={tab.id}
							ref={(el) => {
								tabRefs.current[tab.id] = el;
							}}
							type="button"
							role="tab"
							id={`tab-${tab.id}`}
							aria-selected={isSelected}
							aria-controls="portfolio-tabpanel"
							tabIndex={isSelected ? 0 : -1}
							onClick={() => onSelect(tab.id)}
							onKeyDown={(event) => handleKeyDown(event, index)}
							className={`pressable relative inline-flex min-h-11 cursor-pointer items-center text-[15px] tracking-[-0.006em] transition-colors duration-150 ${focusRing} ${
								isSelected
									? "font-medium text-text-primary"
									: "font-normal text-text-faint hover:text-text-primary"
							}`}
						>
							{/* Hidden medium-weight copy reserves the active width, so tabs never shift */}
							<span className="inline-grid">
								<span className="col-start-1 row-start-1">{tab.label}</span>
								<span
									aria-hidden
									className="invisible col-start-1 row-start-1 font-medium"
								>
									{tab.label}
								</span>
							</span>
						</button>
					);
				})}

				{/* Sliding GPU-accelerated active underline */}
				<span
					aria-hidden
					className="pointer-events-none absolute bottom-2 left-0 h-[1.5px] origin-left bg-text-primary"
					style={{
						width: "1px",
						opacity: indicator.ready ? 1 : 0,
						transform: `translate3d(${indicator.left}px, 0, 0) scaleX(${indicator.width})`,
						transition: indicator.animated
							? "transform 240ms var(--ease-out), opacity 140ms ease"
							: "none",
					}}
				/>
			</div>
		</nav>
	);
}
