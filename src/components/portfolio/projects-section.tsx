import type { ProjectEntry } from "#/content/types";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { ProjectSourceLinks } from "./project-source-links";
import { SectionHeading } from "./section-heading";

export function ProjectArticle({
	project,
	headingLevel = "h3",
	featured = false,
}: {
	project: ProjectEntry;
	headingLevel?: "h2" | "h3";
	featured?: boolean;
}) {
	const { ui } = useLocaleContent();
	const Heading = headingLevel;

	return (
		<article className="border-t border-border-strong pt-7">
			{featured ? (
				<p className="editorial-label mb-3">{ui.projects.featured}</p>
			) : null}
			<Heading className="font-medium text-2xl tracking-tight text-text-primary md:text-3xl">
				{project.name}
			</Heading>
			<p className="mt-3 max-w-xl text-pretty text-base text-text-muted leading-relaxed md:text-lg">
				{project.description}
			</p>
			<p className="mt-3 max-w-xl text-pretty text-sm text-text-faint leading-relaxed">
				{project.highlight}
			</p>
			<p className="mt-4 text-sm text-text-faint">{project.category}</p>
			<ul className="mt-3 flex flex-wrap gap-1.5">
				{project.stack.map((tech) => (
					<li
						key={tech}
						className="rounded-full border border-border-subtle bg-surface-raised/60 px-2.5 py-0.5 text-text-muted text-xs"
					>
						{tech}
					</li>
				))}
			</ul>
			<ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
				{project.url ? (
					<li>
						<a
							href={project.url}
							target="_blank"
							rel="noopener noreferrer"
							className={`editorial-link inline-flex min-h-11 items-center gap-2 ${focusRing}`}
						>
							{ui.projects.liveDemo}
							<span aria-hidden>↗</span>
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

	return (
		<section
			id="projects"
			aria-labelledby="projects-heading"
			className="section-reveal scroll-mt-24 portfolio-column section-layout py-12 md:py-20"
		>
			<SectionHeading
				id="projects-heading"
				description={ui.sections.projectsBlurb}
			>
				{ui.sections.projects}
			</SectionHeading>
			<div className="section-body">
				<ProjectArticle project={portfolio.featuredProject} featured />
				{portfolio.projects.length > 0 ? (
					<ul className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:mt-12 md:grid-cols-2">
						{portfolio.projects.map((project) => (
							<li key={project.slug}>
								<ProjectArticle project={project} />
							</li>
						))}
					</ul>
				) : null}
			</div>
		</section>
	);
}
