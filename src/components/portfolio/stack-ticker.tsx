import { useLocaleContent } from "./locale-context";

export function StackTicker() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			aria-label={ui.sections.skills}
			className="portfolio-column pb-8 md:pb-10"
		>
			<div className="ticker border-border-subtle border-y py-3.5">
				<div className="ticker-track">
					<ul className="ticker-set">
						{portfolio.skills.map((skill) => (
							<li
								key={`a-${skill}`}
								className="px-5 font-medium text-text-faint text-xs tracking-wider uppercase"
							>
								{skill}
							</li>
						))}
					</ul>
					<ul aria-hidden="true" className="ticker-set">
						{portfolio.skills.map((skill) => (
							<li
								key={`b-${skill}`}
								className="px-5 font-medium text-text-faint text-xs tracking-wider uppercase"
							>
								{skill}
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	);
}
