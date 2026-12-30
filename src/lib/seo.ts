import { getContent } from "#/content";
import type { Locale } from "#/content/locales";
import {
	defaultLocale,
	isLocale,
	localePath,
	locales,
} from "#/content/locales";
import { portfolioSiteBase } from "#/content/shared";
import type { ProjectEntry } from "#/content/types";

type HeadMeta = {
	title?: string;
	name?: string;
	property?: string;
	content?: string;
	charSet?: string;
};

type HeadLink = {
	rel: string;
	href: string;
	type?: string;
	sizes?: string;
	hrefLang?: string;
};

type HeadScript = {
	type: string;
	children: string;
};

export function absoluteUrl(path: string): string {
	return new URL(path, portfolioSiteBase.url).href;
}

/** Locale-independent ids, so both languages describe the same person and site */
const PERSON_ID = absoluteUrl("/#person");
const WEBSITE_ID = absoluteUrl("/#website");

function buildProjectJsonLd(project: ProjectEntry) {
	const source = project.sources?.[0]?.href;
	return {
		"@type": "SoftwareApplication",
		"@id": absoluteUrl(`/#${project.slug}`),
		name: project.name,
		description: project.description,
		url: project.url ?? source,
		operatingSystem: project.url ? "Web" : "macOS",
		...(project.url && source ? { sameAs: [source] } : {}),
		creator: { "@id": PERSON_ID },
	};
}

function buildJsonLd(locale: Locale) {
	const { portfolio, meta } = getContent(locale);
	const { name, headline, skills, education, links } = portfolio;
	const pageUrl = absoluteUrl(localePath(locale));
	const institutions = [...new Set(education.map((e) => e.institution))];

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				"@id": WEBSITE_ID,
				url: absoluteUrl("/"),
				name,
				inLanguage: [...locales],
				publisher: { "@id": PERSON_ID },
			},
			{
				"@type": "ProfilePage",
				"@id": `${pageUrl}#profile`,
				url: pageUrl,
				name: meta.title,
				description: meta.description,
				inLanguage: locale,
				isPartOf: { "@id": WEBSITE_ID },
				mainEntity: { "@id": PERSON_ID },
			},
			{
				"@type": "Person",
				"@id": PERSON_ID,
				name,
				jobTitle: headline,
				url: absoluteUrl("/"),
				image: absoluteUrl(portfolioSiteBase.ogImage),
				email: `mailto:${links.email}`,
				address: { "@type": "PostalAddress", addressCountry: "SV" },
				sameAs: [links.linkedIn, links.github],
				knowsAbout: [...skills],
				alumniOf: institutions.map((institution) => ({
					"@type": "EducationalOrganization",
					name: institution,
				})),
				worksFor: {
					"@type": "Organization",
					name: portfolio.experience[0]?.company,
				},
			},
			...[portfolio.featuredProject, ...portfolio.projects].map(
				buildProjectJsonLd,
			),
		],
	};
}

function buildHreflangLinks(
	pathBuilder: (locale: Locale) => string,
): HeadLink[] {
	return [
		...locales.map((locale) => ({
			rel: "alternate",
			hrefLang: locale,
			href: absoluteUrl(pathBuilder(locale)),
		})),
		{
			rel: "alternate",
			hrefLang: "x-default",
			href: absoluteUrl(pathBuilder(defaultLocale)),
		},
	];
}

export function buildPortfolioHead(locale: string): {
	meta: HeadMeta[];
	links: HeadLink[];
	scripts: HeadScript[];
} {
	const resolvedLocale = isLocale(locale) ? locale : defaultLocale;
	const { portfolio, meta, site, ui } = getContent(resolvedLocale);
	const canonical = absoluteUrl(localePath(resolvedLocale));
	const image = absoluteUrl(site.ogImage);
	const alternateLocales = locales.filter((loc) => loc !== resolvedLocale);

	return {
		meta: [
			{ title: meta.title },
			{ name: "description", content: meta.description },
			{ name: "author", content: portfolio.name },
			{ name: "robots", content: "index, follow, max-image-preview:large" },
			{ name: "keywords", content: meta.keywords },
			{ property: "og:type", content: "profile" },
			{ property: "og:site_name", content: portfolio.name },
			{ property: "og:locale", content: site.locale },
			...alternateLocales.map((loc) => ({
				property: "og:locale:alternate",
				content: getContent(loc).site.locale,
			})),
			{ property: "og:url", content: canonical },
			{ property: "og:title", content: meta.title },
			{ property: "og:description", content: meta.description },
			{ property: "og:image", content: image },
			{ property: "og:image:width", content: "1200" },
			{ property: "og:image:height", content: "630" },
			{
				property: "og:image:alt",
				content: ui.hero.ogImageAlt(portfolio.name),
			},
			{ property: "profile:first_name", content: "Hector" },
			{ property: "profile:last_name", content: "Torrez" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: meta.title },
			{ name: "twitter:description", content: meta.description },
			{ name: "twitter:image", content: image },
			{
				name: "twitter:image:alt",
				content: ui.hero.ogImageAlt(portfolio.name),
			},
		],
		links: [
			{ rel: "canonical", href: canonical },
			...buildHreflangLinks(localePath),
			{ rel: "me", href: portfolio.links.github },
			{ rel: "me", href: portfolio.links.linkedIn },
		],
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify(buildJsonLd(resolvedLocale)),
			},
		],
	};
}
