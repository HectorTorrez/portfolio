import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { getContent } from "#/content";
import { locales } from "#/content/locales";

function projectSlugs(locale: (typeof locales)[number]) {
	const { featuredProject, projects } = getContent(locale).portfolio;
	return [featuredProject, ...projects].map((project) => project.slug).sort();
}

describe("content", () => {
	it("keeps project slugs in sync across locales", () => {
		const [en, ...rest] = locales.map(projectSlugs);
		for (const slugs of rest) {
			expect(slugs).toEqual(en);
		}
	});

	it("does not repeat the featured project in the projects list", () => {
		for (const locale of locales) {
			const { featuredProject, projects } = getContent(locale).portfolio;
			expect(projects.map((project) => project.slug)).not.toContain(
				featuredProject.slug,
			);
		}
	});

	it("keeps skillGroups aligned with skills in every locale", () => {
		for (const locale of locales) {
			const { skills, skillGroups } = getContent(locale).portfolio;
			const grouped = skillGroups.flatMap((group) => group.items);
			expect(grouped).toEqual([...skills]);
		}
	});

	it("includes stack and highlight for every project", () => {
		for (const locale of locales) {
			const { featuredProject, projects } = getContent(locale).portfolio;
			for (const project of [featuredProject, ...projects]) {
				expect(project.stack.length).toBeGreaterThan(0);
				expect(project.highlight.trim().length).toBeGreaterThan(0);
			}
		}
	});

	it("links an existing, distinct CV for every locale", () => {
		const resumes = locales.map(
			(locale) => getContent(locale).portfolio.links.resume,
		);
		expect(new Set(resumes).size).toBe(locales.length);
		for (const resume of resumes) {
			expect(existsSync(`public${resume}`)).toBe(true);
		}
	});
});
