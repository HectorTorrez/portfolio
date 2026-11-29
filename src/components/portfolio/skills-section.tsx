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
			<dl className="divide-y divide-border-subtle border-border-subtle border-y">
				{portfolio.skillGroups.map((group, index) => (
					<Reveal key={group.label} delay={index * 45}>
						<div className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-6">
							<dt className="font-mono text-[11.5px] text-text-faint uppercase tracking-wider">
								{group.label}
							</dt>
							<dd className="text-pretty text-sm text-text-muted leading-relaxed">
								{group.items.join(" · ")}
							</dd>
						</div>
					</Reveal>
				))}
			</dl>
		</section>
	);
}
