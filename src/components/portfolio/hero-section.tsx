import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";

export function HeroSection() {
	const { portfolio, ui } = useLocaleContent();

	const links = [
		{ href: portfolio.links.github, label: ui.hero.github },
		{ href: portfolio.links.linkedIn, label: ui.hero.linkedIn },
		{ href: portfolio.links.resume, label: ui.hero.resume },
	] as const;

	return (
		<section
			id="top"
			aria-labelledby="hero-heading"
			className="essay-column pt-8 pb-12 sm:pt-10 sm:pb-14"
		>
			<div className="stagger-children space-y-4">
				<h1
					id="hero-heading"
					className="text-pretty font-medium text-[15px] text-text-primary leading-relaxed sm:text-base"
				>
					{portfolio.heroSubtitle}
				</h1>
				<p className="text-pretty text-[15px] text-text-muted leading-[1.7]">
					{portfolio.heroSupportingText}
				</p>
				<ul className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-sm">
					{links.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								className={`editorial-link group inline-flex min-h-11 items-center gap-1 text-text-muted underline decoration-border-strong hover:text-text-primary hover:opacity-100 ${focusRing}`}
							>
								{link.label}
								<span
									aria-hidden
									className="arrow-up-right text-xs text-text-faint group-hover:text-text-primary"
								>
									↗
								</span>
								<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
							</a>
						</li>
					))}
					<li>
						<a
							href="#contact"
							className={`editorial-link inline-flex min-h-11 items-center text-text-muted underline decoration-border-strong hover:text-text-primary hover:opacity-100 ${focusRing}`}
						>
							{ui.hero.emailMe}
						</a>
					</li>
				</ul>
			</div>
		</section>
	);
}
