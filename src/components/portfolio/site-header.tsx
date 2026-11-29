import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";

import type { Locale } from "#/content/locales";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";

function NavSectionLink({
	locale,
	href,
	isHome,
	isCurrent,
	className,
	onClick,
	children,
}: {
	locale: Locale;
	href: string;
	isHome: boolean;
	isCurrent: boolean;
	className: string;
	onClick?: () => void;
	children: React.ReactNode;
}) {
	if (href.startsWith("#")) {
		if (isHome) {
			return (
				<a href={href} onClick={onClick} className={className}>
					{children}
				</a>
			);
		}
		return (
			<Link
				to="/$locale"
				params={{ locale }}
				hash={href.slice(1)}
				onClick={onClick}
				className={className}
			>
				{children}
			</Link>
		);
	}

	if (href === "/projects") {
		return (
			<Link
				to="/$locale/projects"
				params={{ locale }}
				aria-current={isCurrent ? "page" : undefined}
				onClick={onClick}
				className={className}
			>
				{children}
			</Link>
		);
	}

	return (
		<a
			href={href}
			aria-current={isCurrent ? "page" : undefined}
			onClick={onClick}
			className={className}
		>
			{children}
		</a>
	);
}

export function SiteHeader() {
	const { portfolio, locale, ui } = useLocaleContent();
	const firstName = portfolio.name.split(" ")[0] ?? portfolio.name;
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [scrollProgress, setScrollProgress] = useState(0);
	const mobileMenuId = useId();

	useEffect(() => {
		const onScroll = () => {
			const y = window.scrollY;
			setScrolled(y > 8);
			const maxScroll =
				document.documentElement.scrollHeight - window.innerHeight;
			setScrollProgress(
				maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0,
			);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);

	useEffect(() => {
		if (!menuOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMenuOpen(false);
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [menuOpen]);

	const navItems = ui.nav.map((item) => ({
		...item,
		isCurrent:
			item.href.startsWith("/") &&
			(pathname === `/${locale}${item.href}` ||
				pathname === `/${locale}${item.href}/`),
	}));

	return (
		<header
			className={`sticky top-0 z-50 border-b bg-surface-base/80 backdrop-blur-md transition-colors duration-200 ${
				scrolled ? "border-border-subtle" : "border-transparent"
			}`}
		>
			<div className="portfolio-column flex items-center justify-between gap-3 py-4">
				{isHome ? (
					<a
						href="#top"
						className={`editorial-link shrink-0 font-medium text-sm tracking-tight no-underline ${focusRing}`}
					>
						{firstName.toLowerCase()}
					</a>
				) : (
					<Link
						to="/$locale"
						params={{ locale }}
						hash="top"
						className={`editorial-link shrink-0 font-medium text-sm tracking-tight no-underline ${focusRing}`}
					>
						{firstName.toLowerCase()}
					</Link>
				)}

				<div className="flex min-w-0 items-center gap-1 sm:gap-2">
					<nav aria-label={ui.a11y.pageSections} className="min-w-0">
						<ul className="flex items-center gap-0.5 sm:gap-1">
							{navItems.map((item) => (
								<li key={item.href} className="hidden sm:list-item">
									<NavSectionLink
										locale={locale}
										href={item.href}
										isHome={isHome}
										isCurrent={item.isCurrent}
										className={`editorial-link inline-flex min-h-11 items-center px-1.5 text-sm no-underline sm:px-2 ${focusRing} ${
											item.isCurrent
												? "text-text-primary"
												: "text-text-muted hover:text-text-primary"
										}`}
									>
										{item.label}
									</NavSectionLink>
								</li>
							))}
							<li>
								<a
									href={portfolio.links.resume}
									target="_blank"
									rel="noopener noreferrer"
									className={`editorial-link inline-flex min-h-11 items-center px-1.5 font-medium text-sm text-text-primary no-underline sm:px-2 ${focusRing}`}
								>
									{ui.contact.resume}
									<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
								</a>
							</li>
						</ul>
					</nav>

					<LocaleSwitcher locale={locale} />
					<ThemeToggle />

					<button
						type="button"
						aria-expanded={menuOpen}
						aria-controls={mobileMenuId}
						aria-label={menuOpen ? ui.a11y.closeMenu : ui.a11y.openMenu}
						onClick={() => setMenuOpen((open) => !open)}
						className={`pressable inline-flex size-11 items-center justify-center rounded-full text-text-muted hover:text-text-primary sm:hidden ${focusRing}`}
					>
						{menuOpen ? (
							<X aria-hidden className="icon-swap-in size-5" />
						) : (
							<Menu aria-hidden className="icon-swap-in size-5" />
						)}
					</button>
				</div>
			</div>

			{menuOpen ? (
				<nav
					id={mobileMenuId}
					aria-label={ui.a11y.pageSections}
					className="portfolio-column border-border-subtle border-b pb-3 sm:hidden"
				>
					<ul className="flex flex-col">
						{navItems.map((item) => (
							<li key={item.href}>
								<NavSectionLink
									locale={locale}
									href={item.href}
									isHome={isHome}
									isCurrent={item.isCurrent}
									onClick={() => setMenuOpen(false)}
									className={`editorial-link flex min-h-11 items-center text-base no-underline ${focusRing} ${
										item.isCurrent
											? "text-text-primary"
											: "text-text-muted hover:text-text-primary"
									}`}
								>
									{item.label}
								</NavSectionLink>
							</li>
						))}
					</ul>
				</nav>
			) : null}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left bg-text-primary/40 transition-opacity duration-200"
				style={{
					transform: `scaleX(${scrollProgress})`,
					opacity: scrolled ? 1 : 0,
				}}
			/>
		</header>
	);
}
