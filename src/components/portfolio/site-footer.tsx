import { CopyEmailButton } from "./copy-email-button";
import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";
import { Reveal } from "./reveal";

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
		<footer id="contact" className="essay-column scroll-mt-20 pt-10 pb-20">
			<Reveal>
				<div className="border-border-subtle border-t pt-8">
					<p className="text-pretty text-sm text-text-muted leading-relaxed">
						{ui.contact.blurb}
					</p>
					<div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
						<div className="flex flex-wrap items-center gap-x-4 gap-y-1">
							<a
								href={`mailto:${portfolio.links.email}`}
								className={`editorial-link inline-flex min-h-11 items-center text-sm text-text-primary underline decoration-border-strong ${focusRing}`}
							>
								{portfolio.links.email}
							</a>
							<CopyEmailButton email={portfolio.links.email} />
						</div>

						<ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
							{links.map((link) => (
								<li key={link.href}>
									<a
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										className={`editorial-link group inline-flex min-h-11 items-center gap-1 text-[13px] text-text-muted hover:text-text-primary hover:opacity-100 ${focusRing}`}
									>
										{link.label}
										<span
											aria-hidden
											className="arrow-up-right text-xs text-text-faint group-hover:text-text-primary"
										>
											↗
										</span>
										<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
			</Reveal>
		</footer>
	);
}
