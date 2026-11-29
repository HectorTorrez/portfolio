import type { PointerEvent } from "react";

import { CopyEmailButton } from "./copy-email-button";
import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

function handleFooterPointerMove(event: PointerEvent<HTMLElement>) {
	const rect = event.currentTarget.getBoundingClientRect();
	const x = event.clientX - rect.left;
	const y = event.clientY - rect.top;
	event.currentTarget.style.setProperty("--mx", `${x.toFixed(0)}px`);
	event.currentTarget.style.setProperty("--my", `${y.toFixed(0)}px`);
}

export function SiteFooter() {
	const { portfolio, ui } = useLocaleContent();

	const links = [
		{
			href: portfolio.links.resume,
			label: ui.contact.resume,
		},
		{
			href: portfolio.links.linkedIn,
			label: ui.contact.linkedInProfile,
		},
		{
			href: portfolio.links.github,
			label: ui.contact.githubProfile,
		},
	] as const;

	return (
		<footer
			id="contact"
			onPointerMove={handleFooterPointerMove}
			className="engage-footer contact-spotlight scroll-mt-24 border-border-subtle border-t"
		>
			<div aria-hidden="true" className="engage-grid" />
			<div className="portfolio-column relative py-20 md:py-28">
				<Reveal>
					<SectionHeading id="contact-heading">
						{ui.sections.contact}
					</SectionHeading>
					<p className="engage-title mt-6 max-w-2xl text-balance text-text-primary">
						{ui.contact.title}
					</p>
					<p className="mt-4 max-w-lg text-pretty text-base text-text-muted leading-relaxed">
						{ui.contact.blurb}
					</p>

					<div className="mt-8 flex flex-wrap items-center gap-4">
						<a
							href={`mailto:${portfolio.links.email}`}
							className={`pressable group inline-flex min-h-12 max-w-full items-center gap-2.5 rounded-full bg-text-primary px-6 font-medium text-sm text-surface-base break-all hover:opacity-90 ${focusRing}`}
						>
							{portfolio.links.email}
							<span aria-hidden className="arrow-up-right">
								↗
							</span>
						</a>
						<div className="inline-flex items-center rounded-full border border-border-subtle bg-surface-overlay px-4">
							<CopyEmailButton email={portfolio.links.email} />
						</div>
					</div>
				</Reveal>

				<Reveal delay={110}>
					<ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 border-border-subtle border-t pt-6">
						{links.map((link) => (
							<li key={link.href} className="flex items-center">
								<a
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className={`editorial-link group inline-flex min-h-11 items-center gap-1.5 text-sm text-text-muted hover:text-text-primary hover:opacity-100 ${focusRing}`}
								>
									{link.label}
									<span
										aria-hidden
										className="arrow-up-right text-text-faint group-hover:text-text-primary"
									>
										↗
									</span>
									<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
								</a>
							</li>
						))}
					</ul>
				</Reveal>
			</div>
		</footer>
	);
}
