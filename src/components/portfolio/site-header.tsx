import { Link, useRouterState } from "@tanstack/react-router";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
	const { portfolio, locale, ui } = useLocaleContent();
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

	return (
		<header className="essay-column pt-10 sm:pt-16">
			<div className="flex items-center justify-between gap-4">
				<div className="min-w-0">
					{isHome ? (
						<a
							href="#top"
							className={`editorial-link inline-block font-medium text-[15px] tracking-tight text-text-primary no-underline ${focusRing}`}
						>
							{portfolio.name}
						</a>
					) : (
						<Link
							to="/$locale"
							params={{ locale }}
							className={`editorial-link inline-block font-medium text-[15px] tracking-tight text-text-primary no-underline ${focusRing}`}
						>
							{portfolio.name}
						</Link>
					)}
					<p className="text-[13px] text-text-faint">
						{portfolio.headline} · {portfolio.location}
					</p>
				</div>

				<div className="flex shrink-0 items-center gap-1">
					<a
						href={portfolio.links.resume}
						target="_blank"
						rel="noopener noreferrer"
						className={`editorial-link group inline-flex min-h-11 items-center gap-1 px-2 text-xs text-text-muted no-underline hover:text-text-primary hover:opacity-100 ${focusRing}`}
					>
						{ui.contact.resume}
						<span aria-hidden className="arrow-up-right text-text-faint">
							↗
						</span>
						<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
					</a>
					<LocaleSwitcher locale={locale} />
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
}
