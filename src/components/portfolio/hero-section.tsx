import { focusRing } from "./focus-ring";
import { HeroCanvas } from "./hero-canvas";
import { useLocaleContent } from "./locale-context";
import { StackTicker } from "./stack-ticker";

export function HeroSection() {
	const { portfolio, ui } = useLocaleContent();

	const quickLinks = [
		{ href: portfolio.links.resume, label: ui.hero.resume },
		{ href: portfolio.links.github, label: ui.hero.github },
		{ href: portfolio.links.linkedIn, label: ui.hero.linkedIn },
	] as const;

	return (
		<div className="lg:flex lg:min-h-[min(calc(100svh-4.5rem),54rem)] lg:flex-col">
			<section
				id="top"
				aria-labelledby="hero-heading"
				className="relative overflow-hidden lg:flex lg:flex-1 lg:items-center"
			>
				<div className="hero-canvas-fade h-[clamp(280px,52vw,420px)] -mb-14 sm:-mb-20 lg:absolute lg:inset-0 lg:mb-0 lg:h-auto">
					<HeroCanvas />
				</div>

				<div className="portfolio-column relative pt-4 pb-12 sm:pt-6 lg:pointer-events-none lg:py-16">
					<div className="stagger-children max-w-2xl lg:pointer-events-auto lg:w-fit">
						<p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-border-subtle bg-surface-overlay/85 px-3.5 py-1.5 text-xs text-text-muted backdrop-blur-sm">
							<span aria-hidden className="status-dot size-2 shrink-0">
								<span className="size-1.5 rounded-full bg-accent-status" />
							</span>
							<span className="font-medium text-text-primary">
								{ui.hero.status}
							</span>
							<span aria-hidden className="text-text-faint">
								·
							</span>
							<span>{ui.hero.workArrangement}</span>
						</p>

						<h1
							id="hero-heading"
							className="editorial-display mt-7 max-w-[680px] text-balance text-4xl text-text-primary sm:text-5xl md:text-[3.5rem] md:leading-[1.04]"
						>
							{portfolio.heroSubtitle}
						</h1>

						<p className="mt-6 max-w-[490px] text-pretty text-base text-text-muted leading-relaxed md:text-lg">
							{portfolio.heroSupportingText}
						</p>

						<div className="mt-7 flex items-center gap-4">
							<span
								aria-hidden
								className="signature-line h-px w-8 shrink-0 bg-border-strong"
							/>
							<div className="flex flex-col">
								<span className="font-medium text-sm text-text-primary leading-snug">
									{portfolio.name}
								</span>
								<span className="text-text-faint text-xs leading-snug">
									{portfolio.headline} · {portfolio.location}
								</span>
							</div>
						</div>

						<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
							<a
								href="#projects"
								className={`pressable group inline-flex min-h-12 items-center gap-3 rounded-full bg-text-primary px-6 font-medium text-sm text-surface-base hover:opacity-90 ${focusRing}`}
							>
								{ui.hero.viewProjects}
								<span aria-hidden className="arrow-down">
									↓
								</span>
							</a>
							<a
								href="#contact"
								className={`editorial-link group inline-flex min-h-12 items-center gap-2 font-medium text-sm ${focusRing}`}
							>
								{ui.hero.emailMe}
								<span aria-hidden className="arrow-up-right text-text-faint">
									↗
								</span>
							</a>
						</div>

						<ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
							{quickLinks.map((link) => (
								<li key={link.href}>
									<a
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										className={`editorial-link group inline-flex min-h-11 items-center gap-1.5 text-text-muted hover:text-text-primary hover:opacity-100 ${focusRing}`}
									>
										{link.label}
										<span
											aria-hidden
											className="arrow-up-right text-text-faint group-hover:text-text-primary"
										>
											↗
										</span>
										<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<StackTicker />
		</div>
	);
}
