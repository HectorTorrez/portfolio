import type { PortfolioLinks } from "./types";

export const portfolioSiteBase = {
	url: "https://hectortorrez.com",
	ogImage: "/og-image.png",
} as const;

export const portfolioLinks: PortfolioLinks = {
	email: "torrezhectorb@gmail.com",
	linkedIn: "https://www.linkedin.com/in/hector-torrez",
	github: "https://github.com/HectorTorrez",
	x: "https://x.com/hectortorrez00",
	resume: "/hector-torrez-cv.pdf",
};

export const portfolioSkillGroupsBase = {
	frontend: [
		"TypeScript",
		"JavaScript",
		"React",
		"Next.js",
		"TanStack Start",
		"TanStack Query",
	],
	backend: ["Node.js", "NestJS", "Express.js", "Go"],
	data: ["SQL", "PostgreSQL", "Supabase"],
	infrastructure: ["Cloudflare Workers", "AWS", "Docker"],
} as const;

export const portfolioSkills = [
	...portfolioSkillGroupsBase.frontend,
	...portfolioSkillGroupsBase.backend,
	...portfolioSkillGroupsBase.data,
	...portfolioSkillGroupsBase.infrastructure,
] as const;

export const knowledgeHubProject = {
	name: "KnowledgeHub AI",
	slug: "knowledgehub-ai",
	url: "https://app.knowledgehubai.dev/",
	sources: [
		{
			kind: "source",
			href: "https://github.com/HectorTorrez/knowledgehub-ai",
		},
	],
	stack: [
		"NestJS",
		"TanStack Start",
		"PostgreSQL",
		"pgvector",
		"Prisma",
		"OpenAI",
		"Redis",
	],
} as const;

export const kiloraProject = {
	name: "Kilora",
	slug: "kilora",
	url: "https://kilora.dev/",
	sources: [
		{
			kind: "source",
			href: "https://github.com/HectorTorrez/kilora",
		},
	],
	stack: ["React", "TanStack Start", "Go", "PostgreSQL"],
} as const;

export const blinkProject = {
	name: "Blink",
	slug: "blink",
	sources: [
		{
			kind: "source",
			href: "https://github.com/HectorTorrez/nook-notes",
		},
	],
	stack: ["SwiftUI", "Swift", "macOS"],
} as const;
