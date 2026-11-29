import { useLocaleContent } from "./locale-context";
import { SectionHeading } from "./section-heading";

export function SkillsSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="skills"
			aria-labelledby="skills-heading"
			className="section-reveal scroll-mt-24 portfolio-column section-layout py-12 md:py-20"
		>
			<SectionHeading id="skills-heading">{ui.sections.skills}</SectionHeading>
			<ul className="section-body grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
				{portfolio.skillGroups.map((group) => (
					<li key={group.label}>
						<h3 className="editorial-label">{group.label}</h3>
						<p className="mt-2 text-pretty text-sm text-text-muted leading-relaxed md:text-base">
							{group.items.join(" · ")}
						</p>
					</li>
				))}
			</ul>
		</section>
	);
}
