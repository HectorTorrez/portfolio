import { useLocaleContent } from "./locale-context";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function EducationSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="education"
			aria-labelledby="education-heading"
			className="scroll-mt-24 portfolio-column section-layout border-border-subtle border-t py-16 md:py-24"
		>
			<Reveal>
				<SectionHeading id="education-heading">
					{ui.sections.education}
				</SectionHeading>
			</Reveal>
			<ul className="section-body flex flex-col gap-6">
				{portfolio.education.map((edu, index) => (
					<li key={`${edu.institution}-${edu.period}`}>
						<Reveal delay={index * 85}>
							<article>
								<h3 className="font-medium text-base text-text-primary md:text-lg">
									{edu.credential}
								</h3>
								<p className="mt-1 text-sm text-text-muted">
									{edu.institution}
								</p>
								<p className="mt-1 text-text-faint text-sm tabular-nums">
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
