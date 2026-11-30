import {
	createRootRoute,
	HeadContent,
	Scripts,
	useRouterState,
} from "@tanstack/react-router";
import { lazy, Suspense } from "react";

import { ThemeProvider } from "#/components/portfolio/theme-provider";
import { localeFromPathname } from "#/content/locales";
import { LIGHT_THEME_COLOR, themeInitScript } from "#/lib/theme";

import appCss from "../styles.css?url";

const PortfolioDevtools = import.meta.env.DEV
	? lazy(() =>
			import("#/components/portfolio/tanstack-devtools").then((module) => ({
				default: module.PortfolioDevtools,
			})),
		)
	: null;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				name: "theme-color",
				content: LIGHT_THEME_COLOR,
			},
		],
		links: [
			{ rel: "preconnect", href: "https://fonts.googleapis.com" },
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous",
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..600;1,9..40,400..500&family=IBM+Plex+Mono:wght@400;500&display=swap",
			},
			{
				rel: "stylesheet",
				href: appCss,
			},
			{ rel: "manifest", href: "/manifest.json" },
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml",
			},
			{
				rel: "icon",
				href: "/favicon-32.png",
				type: "image/png",
				sizes: "32x32",
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				sizes: "48x48",
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				sizes: "180x180",
			},
		],
	}),
	shellComponent: RootDocument,
});

function useDocumentLang(): string {
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	return localeFromPathname(pathname);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	const lang = useDocumentLang();

	return (
		<html lang={lang} suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: inline theme bootstrap avoids flash before hydration */}
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
				<HeadContent />
			</head>
			<body className="touch-manipulation antialiased">
				<ThemeProvider>{children}</ThemeProvider>
				{PortfolioDevtools ? (
					<Suspense fallback={null}>
						<PortfolioDevtools />
					</Suspense>
				) : null}
				<Scripts />
			</body>
		</html>
	);
}
