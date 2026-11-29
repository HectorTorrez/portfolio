import { Link } from "@tanstack/react-router";

import type { Locale } from "#/content/locales";

import { focusRing } from "./focus-ring";
import { LocaleProvider, useLocaleContent } from "./locale-context";
import { ProjectArticle } from "./projects-section";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type ProjectsPageProps = {
	locale: Locale;
};

export function ProjectsPage({ locale }: ProjectsPageProps) {
	return (
		<LocaleProvider locale={locale}>
			<ProjectsPageContent />
		</LocaleProvider>
	);
}

function ProjectsPageContent() {
	const { locale, portfolio, ui } = useLocaleContent();
	const copy = ui.projectsPage;

	return (
		<div className="min-h-dvh bg-surface-base">
			<a className="skip-link" href="#main-content">
				{ui.skipToContent}
			</a>

			<SiteHeader />

			<main id="main-content" className="essay-column py-10">
				<Link
					to="/$locale"
					params={{ locale }}
					className={`editorial-link inline-flex min-h-11 items-center text-sm text-text-muted ${focusRing}`}
				>
					← {copy.backHome}
				</Link>

				<header className="mt-6">
					<h1 className="font-medium text-lg text-text-primary">
						{copy.title}
					</h1>
					<p className="mt-1.5 text-sm text-text-muted leading-relaxed">
						{copy.blurb}
					</p>
				</header>

				<ul className="stagger-children mt-8 flex flex-col gap-2">
					{[portfolio.featuredProject, ...portfolio.projects].map((project) => (
						<li key={project.slug}>
							<ProjectArticle project={project} headingLevel="h2" />
						</li>
					))}
				</ul>
			</main>

			<SiteFooter />
		</div>
	);
}
