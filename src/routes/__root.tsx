import {
	createRootRoute,
	HeadContent,
	Scripts,
	useRouterState,
} from "@tanstack/react-router";
import { lazy, Suspense } from "react";

import { NotFound } from "#/components/portfolio/not-found";
import { ThemeProvider } from "#/components/portfolio/theme-provider";
import { getContent } from "#/content";
import { defaultLocale, localeFromPathname } from "#/content/locales";
import { LIGHT_THEME_COLOR, themeInitScript } from "#/lib/theme";

import appCss from "../styles.css?inline";

const fontFaceCss = `@font-face{font-family:"Schibsted Grotesk";font-style:normal;font-weight:400 600;font-display:swap;src:url("/fonts/schibsted-grotesk-latin.woff2") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:"IBM Plex Mono";font-style:normal;font-weight:400;font-display:swap;src:url("/fonts/ibm-plex-mono-latin-400.woff2") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}@font-face{font-family:"IBM Plex Mono";font-style:normal;font-weight:500;font-display:swap;src:url("/fonts/ibm-plex-mono-latin-500.woff2") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;}`;

// Stable references: React rewrites innerHTML whenever this object changes identity,
// which would re-parse the stylesheet and reload the fonts on every navigation.
const inlineStylesHtml = { __html: `${fontFaceCss}${appCss}` };
const themeInitHtml = { __html: themeInitScript };

const { portfolio } = getContent(defaultLocale);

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
			// Fallback for pages without their own title, such as the 404
			{ title: portfolio.name },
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
			{
				rel: "preload",
				as: "font",
				type: "font/woff2",
				href: "/fonts/schibsted-grotesk-latin.woff2",
				crossOrigin: "anonymous",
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
	notFoundComponent: NotFound,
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
				<script dangerouslySetInnerHTML={themeInitHtml} />
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: inline compiled stylesheet eliminates render-blocking CSS request */}
				<style dangerouslySetInnerHTML={inlineStylesHtml} />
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
