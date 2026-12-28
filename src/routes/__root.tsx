import {
	createRootRoute,
	HeadContent,
	Link,
	Scripts,
} from "@tanstack/react-router";

import { NotFound } from "../components/NotFound";
import { SITE } from "../lib/site";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, viewport-fit=cover",
			},
			{ name: "theme-color", content: SITE.themeColor },
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap",
			},
			{ rel: "icon", href: "/favicon.ico", sizes: "any" },
			{
				rel: "icon",
				href: "/favicon-32.png",
				sizes: "32x32",
				type: "image/png",
			},
			{
				rel: "icon",
				href: "/favicon-16.png",
				sizes: "16x16",
				type: "image/png",
			},
			{ rel: "manifest", href: "/manifest.json" },
			{
				rel: "alternate",
				type: "application/rss+xml",
				title: SITE.title,
				href: "/feed.xml",
			},
		],
	}),
	notFoundComponent: NotFound,
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin=""
				/>
				<HeadContent />
			</head>
			<body>
				<a
					href="#main-content"
					className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:z-[200] focus:-translate-x-1/2 focus:rounded-md focus:border focus:border-neutral-600 focus:bg-black focus:px-4 focus:py-2 focus:font-sans focus:text-sm focus:text-neutral-100"
				>
					Skip to main content
				</a>
				<header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-3 px-4 pt-4">
					<Link
						to="/"
						data-ship-cursor="terminal"
						className="pointer-events-auto font-serif text-lg leading-tight tracking-tight text-neutral-200 transition-colors hover:text-white sm:text-xl"
					>
						<span className="block">Jacob D. Castro</span>
						<span className="mt-1 block font-sans text-xs font-normal tracking-normal text-neutral-400 sm:text-sm">
							Senior Software Engineer
						</span>
					</Link>
					<a
						href="/resume.pdf"
						data-ship-cursor="terminal"
						className="pointer-events-auto rounded-md border border-neutral-600 bg-black/80 px-3 py-1.5 font-sans text-sm text-neutral-200 backdrop-blur-sm transition-colors hover:border-neutral-400 hover:text-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white"
					>
						Résumé
					</a>
				</header>
				<main id="main-content">{children}</main>
				<Scripts />
			</body>
		</html>
	);
}
