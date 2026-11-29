import { useLocaleContent } from "./locale-context";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function SkillsSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="skills"
			aria-labelledby="skills-heading"
			className="scroll-mt-24 portfolio-column section-layout border-border-subtle border-t py-16 md:py-24"
		>
			<Reveal>
				<SectionHeading id="skills-heading">
					{ui.sections.skills}
				</SectionHeading>
			</Reveal>
			<ul className="section-body grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
				{portfolio.skillGroups.map((group, index) => (
					<li key={group.label}>
						<Reveal
							delay={index * 75}
							className="border-border-subtle border-t pt-4"
						>
							<h3 className="editorial-label">{group.label}</h3>
							<p className="mt-2.5 text-pretty text-sm text-text-primary leading-relaxed md:text-[0.95rem]">
								{group.items.join(" · ")}
							</p>
						</Reveal>
					</li>
				))}
			</ul>
		</section>
	);
}
