import type { ExperienceEntry } from "#/content/types";

export function ExperienceJob({ job }: { job: ExperienceEntry }) {
	const isCurrent = !job.endDateTime;

	return (
		<article className="relative">
			<span
				aria-hidden
				className={`absolute top-1.5 -left-[1.8125rem] size-2.5 rounded-full ring-4 ring-surface-base sm:-left-[2.3125rem] ${
					isCurrent
						? "bg-text-primary"
						: "border border-border-strong bg-surface-base"
				}`}
			/>
			<header className="flex flex-col gap-1 xl:flex-row xl:items-baseline xl:justify-between xl:gap-4">
				<div>
					<h3 className="font-medium text-base text-text-primary md:text-lg">
						{job.role}
					</h3>
					<p className="mt-0.5 text-sm text-text-muted">
						{job.company}
						{job.location ? (
							<>
								<span className="text-text-faint"> · </span>
								{job.location}
							</>
						) : null}
					</p>
				</div>
				<p className="shrink-0 text-text-faint text-sm tabular-nums">
					<time dateTime={job.startDateTime}>{job.start}</time>
					{" — "}
					{job.endDateTime ? (
						<time dateTime={job.endDateTime}>{job.end}</time>
					) : (
						<span className="font-medium text-text-primary">{job.end}</span>
					)}
				</p>
			</header>
			<ul className="mt-4 list-disc space-y-2 pl-5 marker:text-text-faint">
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
