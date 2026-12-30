import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import type { ProjectEntry } from "#/content/types";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import type { SectionId } from "./sections";

function displayHost(url: string): string {
	try {
		return new URL(url).host.replace(/^www\./, "");
	} catch {
		return url;
	}
}

function ProjectRow({ project }: { project: ProjectEntry }) {
	const { ui } = useLocaleContent();
	const primarySource = project.sources?.[0];
	const primaryHref = project.url ?? primarySource?.href;
	const primaryLabel = project.url
		? displayHost(project.url)
		: ui.projects.source;
	const showSecondarySource = Boolean(project.url && primarySource);

	return (
		<li className="editorial-row group relative">
			<div className="flex items-baseline justify-between gap-4">
				<div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
					{primaryHref ? (
						<a
							href={primaryHref}
							target="_blank"
							rel="noopener noreferrer"
							className={`font-medium text-[15px] tracking-[-0.01em] text-text-primary after:absolute after:inset-0 after:rounded-lg ${focusRing}`}
						>
							{project.name}
							<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
						</a>
					) : (
						<span className="font-medium text-[15px] tracking-[-0.01em] text-text-primary">
							{project.name}
						</span>
					)}
					<span className="text-[13.5px] text-text-faint">
						{project.category}
					</span>
				</div>

				{primaryHref ? (
					<span
						aria-hidden
						className="inline-flex shrink-0 items-center gap-0.5 font-mono text-[12px] text-text-faint transition-colors duration-150 group-hover:text-text-primary"
					>
						{primaryLabel}
						<ArrowUpRight className="arrow-up-right size-3.5" />
					</span>
				) : null}
			</div>

			<p className="mt-1 max-w-[52ch] text-[14px] leading-[1.52] text-text-muted">
				{project.description}
			</p>

			<div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12.5px] text-text-faint">
				<span>{project.stack.slice(0, 5).join(" · ")}</span>
				{showSecondarySource && primarySource ? (
					<>
						<span aria-hidden>·</span>
						<a
							href={primarySource.href}
							target="_blank"
							rel="noopener noreferrer"
							className={`relative z-10 inline-flex items-center gap-0.5 text-text-faint transition-colors duration-150 hover:text-text-primary ${focusRing}`}
						>
							{ui.projects.source}
							<ArrowUpRight aria-hidden className="size-3" />
							<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
						</a>
					</>
				) : null}
			</div>
		</li>
	);
}

function Section({
	id,
	title,
	children,
}: {
	id: SectionId;
	title: string;
	children: ReactNode;
}) {
	return (
		<section
			id={id}
			tabIndex={-1}
			aria-labelledby={`${id}-heading`}
			className="mt-16 outline-none sm:mt-20"
		>
			<h2
				id={`${id}-heading`}
				className="mb-6 font-semibold text-[22px] leading-[1.2] tracking-[-0.02em] text-text-primary"
			>
				{title}
			</h2>
			{children}
		</section>
	);
}

export function ProjectsSection() {
	const { portfolio, ui } = useLocaleContent();
	const allProjects = [portfolio.featuredProject, ...portfolio.projects];

	return (
		<Section id="projects" title={ui.homeSections.projects}>
			<ul className="space-y-3">
				{allProjects.map((project) => (
					<ProjectRow key={project.slug} project={project} />
				))}
			</ul>

			<div className="mt-7">
				<a
					href={portfolio.links.github}
					target="_blank"
					rel="noopener noreferrer"
					className={`editorial-link group inline-flex items-center gap-1 text-[14px] ${focusRing}`}
				>
					<span>{ui.editorial.moreOnGithub}</span>
					<ArrowUpRight aria-hidden className="arrow-up-right size-3.5" />
					<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
				</a>
			</div>
		</Section>
	);
}

export function ExperienceSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<Section id="experience" title={ui.homeSections.experience}>
			<ol className="space-y-6">
				{portfolio.experience.map((job) => (
					<li key={`${job.company}-${job.startDateTime}`}>
						<div className="flex items-baseline justify-between gap-4">
							<div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
								<span className="font-medium text-[15px] tracking-[-0.01em] text-text-primary">
									{job.company}
								</span>
								<span className="text-[14px] text-text-muted">{job.role}</span>
							</div>
							<span className="shrink-0 font-mono text-[12.5px] text-text-faint tabular-nums">
								<time dateTime={job.startDateTime}>{job.start}</time>
								{" – "}
								{job.endDateTime ? (
									<time dateTime={job.endDateTime}>{job.end}</time>
								) : (
									job.end
								)}
							</span>
						</div>

						{job.location ? (
							<p className="mt-0.5 text-[13px] text-text-faint">
								{job.location}
							</p>
						) : null}

						<ul className="mt-2.5 space-y-1.5 border-l border-border-subtle pl-3.5 text-[13.5px] leading-[1.55] text-text-muted">
							{job.highlights.map((highlight) => (
								<li key={highlight}>{highlight}</li>
							))}
						</ul>
					</li>
				))}
			</ol>

			<div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
				<a
					href={portfolio.links.linkedIn}
					target="_blank"
					rel="noopener noreferrer"
					className={`editorial-link group inline-flex items-center gap-1 text-[14px] ${focusRing}`}
				>
					<span>{ui.editorial.fullExperienceLinkedIn}</span>
					<ArrowUpRight aria-hidden className="arrow-up-right size-3.5" />
					<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
				</a>
				<a
					href={portfolio.links.resume}
					target="_blank"
					rel="noopener noreferrer"
					className={`editorial-link group inline-flex items-center gap-1 text-[14px] ${focusRing}`}
				>
					<span>{ui.editorial.downloadResume}</span>
					<ArrowUpRight aria-hidden className="arrow-up-right size-3.5" />
					<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
				</a>
			</div>

			<section className="mt-10" aria-labelledby="education-heading">
				<h3
					id="education-heading"
					className="mb-3 font-medium text-[15px] tracking-[-0.01em] text-text-primary"
				>
					{ui.sections.education}
				</h3>
				<ul className="space-y-2.5">
					{portfolio.education.map((entry) => (
						<li
							key={`${entry.institution}-${entry.credential}`}
							className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5"
						>
							<div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
								<span className="font-medium text-[14px] text-text-primary">
									{entry.credential}
								</span>
								<span className="text-[13.5px] text-text-muted">
									{entry.institution}
								</span>
							</div>
							<span className="shrink-0 font-mono text-[12.5px] text-text-faint tabular-nums">
								{entry.period}
							</span>
						</li>
					))}
				</ul>
			</section>
		</Section>
	);
}

export function StackSection() {
	const { portfolio, ui } = useLocaleContent();

	return (
		<Section id="stack" title={ui.homeSections.stack}>
			<p className="mb-6 max-w-[56ch] text-[14px] leading-[1.58] text-text-muted">
				{portfolio.heroSupportingText}
			</p>

			<dl className="space-y-4">
				{portfolio.skillGroups.map((group) => (
					<div
						key={group.label}
						className="grid grid-cols-1 gap-1 sm:grid-cols-[120px_1fr] sm:items-baseline sm:gap-4"
					>
						<dt className="font-medium text-[14px] text-text-primary">
							{group.label}
						</dt>
						<dd className="m-0 text-[14px] leading-[1.55] text-text-muted">
							{group.items.join(" · ")}
						</dd>
					</div>
				))}
			</dl>
		</Section>
	);
}
