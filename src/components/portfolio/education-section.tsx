import { useLocaleContent } from "./locale-context";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function EducationSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="education"
			aria-labelledby="education-heading"
			className="essay-column scroll-mt-20 py-10"
		>
			<Reveal>
				<SectionHeading id="education-heading">
					{ui.sections.education}
				</SectionHeading>
			</Reveal>
			<ul className="flex flex-col gap-4">
				{portfolio.education.map((edu, index) => (
					<li key={`${edu.institution}-${edu.period}`}>
						<Reveal delay={index * 55}>
							<article className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
								<div>
									<h3 className="font-medium text-sm text-text-primary">
										{edu.credential}
									</h3>
									<p className="text-[13px] text-text-muted">
										{edu.institution}
									</p>
								</div>
								<p className="shrink-0 font-mono text-text-faint text-xs tabular-nums">
									{edu.period}
								</p>
							</article>
						</Reveal>
					</li>
				))}
			</ul>
		</section>
	);
}
