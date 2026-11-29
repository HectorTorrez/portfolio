import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";

export function HeroSection() {
	const { portfolio, ui } = useLocaleContent();

	const quickLinks = [
		{ href: portfolio.links.resume, label: ui.hero.resume },
		{ href: portfolio.links.github, label: ui.hero.github },
		{ href: portfolio.links.linkedIn, label: ui.hero.linkedIn },
	] as const;

	return (
		<section
			id="top"
			aria-labelledby="hero-heading"
			className="portfolio-column py-16 md:py-28"
		>
			<div className="relative max-w-3xl">
				<p className="editorial-label">
					{portfolio.headline} · {portfolio.location}
				</p>
				<h1
					id="hero-heading"
					className="editorial-display mt-7 text-balance text-5xl text-text-primary sm:text-6xl md:text-7xl"
				>
					{portfolio.name}
				</h1>
				<p className="mt-6 max-w-2xl text-pretty text-xl text-text-primary leading-relaxed md:text-3xl md:leading-snug">
					{portfolio.heroSubtitle}
				</p>
				<p className="mt-4 max-w-xl text-pretty text-base text-text-muted leading-relaxed">
					{portfolio.heroSupportingText}
				</p>
				<p className="mt-5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text-muted">
					<span
						aria-hidden
						className="size-2 shrink-0 rounded-full bg-accent-status"
					/>
					<span className="font-medium text-text-primary">
						{ui.hero.status}
					</span>
					<span aria-hidden className="text-text-faint">
						·
					</span>
					<span>{ui.hero.workArrangement}</span>
				</p>
				<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
					<a
						href="#projects"
						className={`pressable inline-flex min-h-12 items-center gap-3 rounded-full bg-text-primary px-6 font-medium text-sm text-surface-base hover:opacity-85 ${focusRing}`}
					>
						{ui.hero.viewProjects}
						<span aria-hidden>↓</span>
					</a>
					<a
						href="#contact"
						className={`editorial-link inline-flex min-h-12 items-center gap-2 text-sm ${focusRing}`}
					>
						{ui.hero.emailMe}
						<span aria-hidden>↗</span>
					</a>
				</div>
				<ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
					{quickLinks.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								className={`editorial-link inline-flex min-h-11 items-center gap-1 text-text-muted hover:text-text-primary hover:opacity-100 ${focusRing}`}
							>
								{link.label}
								<span aria-hidden className="text-text-faint">
									↗
								</span>
								<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
