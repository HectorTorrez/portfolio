import type { Locale } from "#/content/locales";

import { PortfolioHome } from "./portfolio-home";

type ProjectsPageProps = {
	locale: Locale;
};

export function ProjectsPage({ locale }: ProjectsPageProps) {
	return <PortfolioHome locale={locale} initialTab="projects" />;
}
