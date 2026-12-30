import { describe, expect, it } from "vitest";

import { getContent } from "#/content";
import { locales } from "#/content/locales";
import { buildLlmsTxt } from "#/lib/llms";
import { buildPortfolioHead } from "#/lib/seo";

type GraphNode = { "@type": string; "@id"?: string; name?: string };

function graph(locale: string): GraphNode[] {
	return JSON.parse(buildPortfolioHead(locale).scripts[0].children)["@graph"];
}

describe("seo", () => {
	it("describes one person across locales", () => {
		const ids = locales.map(
			(locale) =>
				graph(locale).find((node) => node["@type"] === "Person")?.["@id"],
		);
		expect(ids[0]).toBeTruthy();
		expect(new Set(ids).size).toBe(1);
	});

	it("keeps descriptions short enough for search results", () => {
		for (const locale of locales) {
			expect(getContent(locale).meta.description.length).toBeLessThanOrEqual(
				155,
			);
		}
	});

	it("lists every project in structured data and llms.txt", () => {
		const { featuredProject, projects } = getContent("en").portfolio;
		const names = graph("en").map((node) => node.name);
		const llms = buildLlmsTxt();
		for (const project of [featuredProject, ...projects]) {
			expect(names).toContain(project.name);
			expect(llms).toContain(project.name);
		}
	});
});
