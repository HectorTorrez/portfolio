import type { PointerEvent } from "react";

import type { ProjectEntry } from "#/content/types";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { ProjectSourceLinks } from "./project-source-links";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

function handleCardPointerMove(event: PointerEvent<HTMLElement>) {
	const rect = event.currentTarget.getBoundingClientRect();
	const x = event.clientX - rect.left;
	const y = event.clientY - rect.top;
	event.currentTarget.style.setProperty("--card-x", `${x.toFixed(0)}px`);
	event.currentTarget.style.setProperty("--card-y", `${y.toFixed(0)}px`);
}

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
		<article
			onPointerMove={handleCardPointerMove}
			className={`editorial-card flex h-full flex-col justify-between rounded-2xl ${
				featured ? "p-7 sm:p-9" : "p-6 sm:p-7"
			}`}
		>
			<div>
				<div className="flex flex-wrap items-center justify-between gap-2">
					<p className="editorial-label">{project.category}</p>
					{featured ? (
						<span className="rounded-full border border-border-subtle bg-surface-raised px-2.5 py-0.5 font-medium text-[0.7rem] text-text-muted tracking-wide">
							{ui.projects.featured}
						</span>
					) : null}
				</div>

				<Heading
					className={`mt-4 font-medium tracking-tight text-text-primary ${
						featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
					}`}
				>
					{project.name}
				</Heading>

				<p className="mt-3 max-w-2xl text-pretty text-sm text-text-muted leading-relaxed md:text-base">
					{project.description}
				</p>

				<p className="mt-3 max-w-2xl text-pretty text-sm text-text-faint leading-relaxed">
					{project.highlight}
				</p>
			</div>

			<div className="mt-6 border-border-subtle border-t pt-5">
				<ul className="flex flex-wrap gap-1.5">
					{project.stack.map((tech) => (
						<li
							key={tech}
							className="rounded-full border border-border-subtle bg-surface-raised/70 px-2.5 py-0.5 text-text-muted text-xs"
						>
							{tech}
						</li>
					))}
				</ul>
				<ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
					{project.url ? (
						<li>
							<a
								href={project.url}
								target="_blank"
								rel="noopener noreferrer"
								className={`editorial-link group inline-flex min-h-11 items-center gap-1.5 font-medium ${focusRing}`}
							>
								{ui.projects.liveDemo}
								<span aria-hidden className="arrow-up-right text-text-faint">
									↗
								</span>
								<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
							</a>
						</li>
					) : null}
					<ProjectSourceLinks project={project} />
				</ul>
			</div>
		</article>
	);
}

export function ProjectsSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<section
			id="projects"
			aria-labelledby="projects-heading"
			className="scroll-mt-24 portfolio-column section-layout border-border-subtle border-t py-16 md:py-24"
		>
			<Reveal>
				<SectionHeading
					id="projects-heading"
					description={ui.sections.projectsBlurb}
				>
					{ui.sections.projects}
				</SectionHeading>
			</Reveal>
			<div className="section-body flex flex-col gap-6">
				<Reveal delay={60}>
					<ProjectArticle project={portfolio.featuredProject} featured />
				</Reveal>
				{portfolio.projects.length > 0 ? (
					<ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
						{portfolio.projects.map((project, index) => (
							<li key={project.slug} className="h-full">
								<Reveal delay={100 + index * 90} className="h-full">
									<ProjectArticle project={project} />
								</Reveal>
							</li>
						))}
					</ul>
				) : null}
			</div>
		</section>
	);
}
