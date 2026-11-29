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
			className="essay-column scroll-mt-20 py-10"
		>
			<Reveal>
				<SectionHeading id="experience-heading">
					{ui.sections.experience}
				</SectionHeading>
			</Reveal>
			<div className="flex flex-col gap-8">
				{portfolio.experience.map((job, index) => (
					<Reveal key={`${job.company}-${job.start}`} delay={index * 55}>
						<ExperienceJob job={job} />
					</Reveal>
				))}
			</div>
		</section>
	);
}
