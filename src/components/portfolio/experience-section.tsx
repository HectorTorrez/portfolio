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
			<div className="section-body divide-y divide-border-subtle">
				{portfolio.experience.map((job, index) => (
					<div
						key={`${job.company}-${job.start}`}
						className={index === 0 ? "pb-10" : "py-10 last:pb-0"}
					>
						<Reveal delay={index * 70}>
							<ExperienceJob job={job} />
						</Reveal>
					</div>
				))}
			</div>
		</section>
	);
}
