import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { isLocale } from "#/content/locales";

// Projects live on the home page; keep old links and their ranking pointing there.
export const Route = createFileRoute("/$locale/projects/")({
	beforeLoad: ({ params }) => {
		if (!isLocale(params.locale)) {
			throw notFound();
		}
		throw redirect({
			to: "/$locale",
			params: { locale: params.locale },
			hash: "projects",
			statusCode: 301,
		});
	},
});
