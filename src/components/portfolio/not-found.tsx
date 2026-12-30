import { Link, useRouterState } from "@tanstack/react-router";

import { getContent } from "#/content";
import { localeFromPathname } from "#/content/locales";

import { focusRing } from "./focus-ring";

export function NotFound() {
	const locale = useRouterState({
		select: (state) => localeFromPathname(state.location.pathname),
	});
	const { ui } = getContent(locale);

	return (
		<main className="essay-column pt-24 pb-32 sm:pt-28">
			<h1 className="font-semibold text-[32px] leading-[1.1] tracking-[-0.03em] text-text-primary">
				{ui.notFound.title}
			</h1>
			<p className="mt-4 text-[16px] leading-[1.5] text-text-muted">
				{ui.notFound.body}
			</p>
			<Link
				to="/$locale"
				params={{ locale }}
				className={`mt-4 inline-flex min-h-11 items-center font-medium text-[15px] text-text-primary underline underline-offset-4 ${focusRing}`}
			>
				{ui.notFound.home}
			</Link>
		</main>
	);
}
