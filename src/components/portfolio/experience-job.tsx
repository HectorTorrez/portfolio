import type { ExperienceEntry } from "#/content/types";

export function ExperienceJob({ job }: { job: ExperienceEntry }) {
	return (
		<article>
			<header className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
				<div>
					<h3 className="font-medium text-[15px] text-text-primary">
						{job.company}
						<span className="font-normal text-text-faint"> · </span>
						<span className="font-normal text-text-muted">{job.role}</span>
					</h3>
					{job.location ? (
						<p className="text-xs text-text-faint">{job.location}</p>
					) : null}
				</div>
				<p className="shrink-0 font-mono text-text-faint text-xs tabular-nums">
					<time dateTime={job.startDateTime}>{job.start}</time>
					{" — "}
					{job.endDateTime ? (
						<time dateTime={job.endDateTime}>{job.end}</time>
					) : (
						<span>{job.end}</span>
					)}
				</p>
			</header>
			<ul className="mt-3 list-disc space-y-1.5 pl-4 marker:text-text-faint">
				{job.highlights.map((item) => (
					<li
						key={item}
						className="text-pretty text-sm text-text-muted leading-relaxed"
					>
						{item}
					</li>
				))}
			</ul>
		</article>
	);
}
