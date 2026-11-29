import { ExperienceJob } from "./experience-job";
import { useLocaleContent } from "./locale-context";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="experience"
			aria-labelledby="experience-heading"
			className="scroll-mt-24 portfolio-column section-layout border-border-subtle border-t py-16 md:py-24"
		>
			<Reveal>
				<SectionHeading id="experience-heading">
					{ui.sections.experience}
				</SectionHeading>
			</Reveal>
			<div className="section-body relative border-border-subtle border-l pl-6 sm:pl-8">
				<div className="flex flex-col gap-12">
					{portfolio.experience.map((job, index) => (
						<Reveal key={`${job.company}-${job.start}`} delay={index * 90}>
							<ExperienceJob job={job} />
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
