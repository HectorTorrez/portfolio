import {
	jotletProject,
	kiloraProject,
	knowledgeHubProject,
	portfolioLinks,
	portfolioSiteBase,
	portfolioSkillGroupsBase,
	portfolioSkills,
	traceBenchProject,
} from "../shared";
import type { PortfolioContent, PortfolioMeta, PortfolioSite } from "../types";

export const portfolioSite: PortfolioSite = {
	...portfolioSiteBase,
	locale: "en_US",
};

export const portfolioMeta: PortfolioMeta = {
	title: "Hector Torrez | Full-Stack Software Engineer · React & TypeScript",
	description:
		"Full-stack software engineer in El Salvador. I build products with React, TypeScript, and Node.js. Open to remote roles in US time zones.",
	keywords:
		"Hector Torrez, software engineer, full-stack, React, TypeScript, TanStack Query, NestJS, Node.js, Docker, AWS, Cloudflare Workers, El Salvador, portfolio",
};

export const portfolio: PortfolioContent = {
	name: "Hector Torrez",
	headline: "Full-stack software engineer",
	heroSubtitle:
		"I build software products end to end, from idea to production.",
	heroSupportingText:
		"Full-stack with TypeScript, React, and Node.js across ERP, logistics, and SaaS — plus AI, Go, and macOS in side projects.",
	location: "El Salvador",
	skills: portfolioSkills,
	skillGroups: [
		{ label: "Frontend", items: portfolioSkillGroupsBase.frontend },
		{ label: "Backend", items: portfolioSkillGroupsBase.backend },
		{ label: "Data", items: portfolioSkillGroupsBase.data },
		{ label: "Infrastructure", items: portfolioSkillGroupsBase.infrastructure },
	],
	experience: [
		{
			company: "JDK Tech",
			role: "Full-stack developer",
			location: "Grand Prairie, Texas (remote, El Salvador)",
			start: "February 2025",
			end: "Present",
			startDateTime: "2025-02",
			highlights: [
				"Fixed a performance bottleneck in invoicing by virtualizing lists, so invoices with hundreds of line items render smoothly for 100+ daily users.",
				"Led frontend architecture for a logistics platform from day one: component structure, coding standards, and PR review ownership.",
				"Built a CI/CD pipeline in Azure Pipelines that deploys to Vercel via the Vercel CLI, standardizing deployments across all our projects.",
			],
		},
		{
			company: "BetaCode",
			role: "Frontend developer",
			location: "El Salvador",
			start: "June 2024",
			end: "February 2025",
			startDateTime: "2024-06",
			endDateTime: "2025-02",
			highlights: [
				"Shipped frontend features for e-commerce and event platforms in React, and contributed to the REST APIs and Node.js services behind them.",
				"Built sites and app features from scratch with Next.js, React, TypeScript, and TanStack Query.",
				"Built dashboard and admin workflows that reduced repetitive operational work.",
			],
		},
		{
			company: "Freelance",
			role: "Full-stack developer",
			location: "El Salvador",
			start: "June 2023",
			end: "May 2024",
			startDateTime: "2023-06",
			endDateTime: "2024-05",
			highlights: [
				"Built a financial management UI with custom Excel-like formulas and real-time calculations.",
				"Integrated backend services, databases, and APIs for internal business workflows.",
				"Built drag-and-drop workflows and the API endpoints behind them.",
			],
		},
	],
	featuredProject: {
		...knowledgeHubProject,
		description:
			"A place for teams to ask questions about their documents and find clear answers, with references to the original information. When the documents don't hold the answer, it says so.",
		highlight:
			"Semantic search with pgvector, inline source citations, and async document processing with a PostgreSQL-backed job queue.",
		category: "Knowledge · AI",
	},
	projects: [
		{
			...traceBenchProject,
			description:
				"A debugger and evals for AI agents. Replay a run step by step, change the prompt at the exact point where it went wrong, and see which tests the change fixes or breaks.",
			highlight:
				"Forks that rerun only the steps after the change, OpenTelemetry trace ingestion, and a single Go binary with the web app, API, and CLI for CI.",
			category: "Developer tools · AI",
		},
		{
			...kiloraProject,
			description:
				"A shared service history for vehicle owners and workshops in El Salvador. Workshops manage orders and AI-assisted quotes, while owners keep their maintenance records wherever they go.",
			highlight:
				"Per-workshop privacy boundaries enforced at the API layer, AI-assisted quotes, and shareable resale reports.",
			category: "Automotive · AI",
		},
		{
			...jotletProject,
			description:
				"Notes within reach, without breaking your flow. A small floating window to capture an idea and get back to work.",
			highlight:
				"Native SwiftUI floating utility window with a global shortcut to capture notes without losing focus.",
			category: "Productivity · macOS",
		},
	],
	education: [
		{
			institution: "Universidad Capitán General Gerardo Barrios",
			credential: "Software engineering",
			period: "June 2021 – December 2024",
		},
		{
			institution: "Universidad Capitán General Gerardo Barrios",
			credential: "Systems engineering technician, programming",
			period: "2018 – 2020",
		},
	],
	links: portfolioLinks,
};
