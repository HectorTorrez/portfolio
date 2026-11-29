import { useLocaleContent } from "./locale-context";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function SkillsSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="skills"
			aria-labelledby="skills-heading"
			className="essay-column scroll-mt-20 py-10"
		>
			<Reveal>
				<SectionHeading id="skills-heading">
					{ui.sections.skills}
				</SectionHeading>
			</Reveal>
			<ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
				{portfolio.skillGroups.map((group, index) => (
					<li key={group.label}>
						<Reveal delay={index * 45}>
							<h3 className="font-mono text-[11px] text-text-faint uppercase tracking-wider">
								{group.label}
							</h3>
							<p className="mt-1 text-pretty text-sm text-text-muted leading-relaxed">
								{group.items.join(" · ")}
							</p>
						</Reveal>
					</li>
				))}
			</ul>
		</section>
	);
}
