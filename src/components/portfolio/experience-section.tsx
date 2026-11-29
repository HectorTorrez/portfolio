import { ExperienceJob } from "./experience-job";
import { useLocaleContent } from "./locale-context";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="experience"
			aria-labelledby="experience-heading"
			className="section-reveal scroll-mt-24 portfolio-column section-layout border-border-subtle border-t py-16 md:py-24"
		>
			<SectionHeading id="experience-heading">
				{ui.sections.experience}
			</SectionHeading>
			<div className="section-body relative border-border-subtle border-l pl-6 sm:pl-8">
				<div className="flex flex-col gap-12">
					{portfolio.experience.map((job) => (
						<ExperienceJob key={`${job.company}-${job.start}`} job={job} />
					))}
				</div>
			</div>
		</section>
	);
}
