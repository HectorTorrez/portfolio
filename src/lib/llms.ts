import { getContent } from "#/content";
import { defaultLocale, localePath, locales } from "#/content/locales";
import type { ProjectEntry } from "#/content/types";
import { absoluteUrl } from "#/lib/seo";

function projectLines(project: ProjectEntry): string {
	const source = project.sources?.[0]?.href;
	const href = project.url ?? source;
	const name = href ? `[${project.name}](${href})` : project.name;
	const details = [
		project.description,
		project.highlight,
		`Stack: ${project.stack.join(", ")}.`,
		project.url && source ? `Source: ${source}` : null,
	];
	return `- ${name}: ${details.filter(Boolean).join(" ")}`;
}

/** Plain-text profile for language models (https://llmstxt.org), built from the site content. */
export function buildLlmsTxt(): string {
	const { portfolio, meta, ui } = getContent(defaultLocale);
	const { links } = portfolio;

	const experience = portfolio.experience.map((job) =>
		[
			`### ${job.role}, ${job.company} (${job.start} – ${job.end})`,
			...(job.location ? ["", job.location] : []),
			"",
			...job.highlights.map((highlight) => `- ${highlight}`),
		].join("\n"),
	);

	return `${[
		`# ${portfolio.name}`,
		`> ${meta.description}`,
		`${portfolio.heroSubtitle} ${portfolio.heroSupportingText}`,
		`## ${ui.homeSections.projects}`,
		[portfolio.featuredProject, ...portfolio.projects]
			.map(projectLines)
			.join("\n"),
		`## ${ui.homeSections.experience}`,
		...experience,
		`## ${ui.sections.education}`,
		portfolio.education
			.map(
				(entry) =>
					`- ${entry.credential}, ${entry.institution} (${entry.period})`,
			)
			.join("\n"),
		`## ${ui.homeSections.stack}`,
		portfolio.skillGroups
			.map((group) => `- ${group.label}: ${group.items.join(", ")}`)
			.join("\n"),
		`## ${ui.sections.contact}`,
		[
			`- Email: ${links.email}`,
			`- [LinkedIn](${links.linkedIn})`,
			`- [GitHub](${links.github})`,
			`- [CV (PDF)](${absoluteUrl(links.resume)})`,
			...locales.map(
				(locale) =>
					`- [Website (${locale})](${absoluteUrl(localePath(locale))})`,
			),
		].join("\n"),
	].join("\n\n")}\n`;
}
