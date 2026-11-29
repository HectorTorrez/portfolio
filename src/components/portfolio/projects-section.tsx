import type { ProjectEntry } from "#/content/types";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { ProjectSourceLinks } from "./project-source-links";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function ProjectArticle({
	project,
	headingLevel = "h3",
}: {
	project: ProjectEntry;
	headingLevel?: "h2" | "h3";
	featured?: boolean;
}) {
	const { ui } = useLocaleContent();
	const Heading = headingLevel;

	return (
		<article className="essay-row group">
			<div className="flex items-baseline justify-between gap-4">
				<Heading className="font-medium text-[15px] text-text-primary">
					{project.name}
				</Heading>
				<span className="shrink-0 font-mono text-[11px] text-text-faint">
					{project.category}
				</span>
			</div>

			<p className="mt-1.5 text-pretty text-sm text-text-muted leading-relaxed">
				{project.description}
			</p>

			<p className="mt-1.5 text-pretty text-[13px] text-text-faint leading-relaxed">
				{project.highlight}
			</p>

			<p className="mt-2 font-mono text-[11.5px] text-text-faint">
				{project.stack.join(" · ")}
			</p>

			<ul className="mt-1 flex flex-wrap gap-x-4 gap-y-0 text-[13px]">
				{project.url ? (
					<li>
						<a
							href={project.url}
							target="_blank"
							rel="noopener noreferrer"
							className={`editorial-link group/link inline-flex min-h-11 items-center gap-1 text-text-primary underline decoration-border-strong ${focusRing}`}
						>
							{ui.projects.liveDemo}
							<span
								aria-hidden
								className="arrow-up-right text-xs text-text-faint"
							>
								↗
							</span>
							<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
						</a>
					</li>
				) : null}
				<ProjectSourceLinks project={project} />
			</ul>
		</article>
	);
}

export function ProjectsSection() {
	const { portfolio, ui } = useLocaleContent();
	const allProjects = [portfolio.featuredProject, ...portfolio.projects];

	return (
		<section
			id="projects"
			aria-labelledby="projects-heading"
			className="essay-column scroll-mt-20 py-10"
		>
			<Reveal>
				<SectionHeading id="projects-heading">
					{ui.sections.projects}
				</SectionHeading>
			</Reveal>
			<ul className="flex flex-col gap-2">
				{allProjects.map((project, index) => (
					<li key={project.slug}>
						<Reveal delay={index * 55}>
							<ProjectArticle project={project} />
						</Reveal>
					</li>
				))}
			</ul>
		</section>
	);
}
