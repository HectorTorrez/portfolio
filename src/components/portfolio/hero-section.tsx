import { useEffect, useRef } from "react";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";

export function HeroSection() {
	const { portfolio, ui } = useLocaleContent();
	const sectionRef = useRef<HTMLElement | null>(null);
	const backdropRef = useRef<HTMLDivElement | null>(null);
	const geoRef = useRef<SVGSVGElement | null>(null);

	useEffect(() => {
		const section = sectionRef.current;
		const backdrop = backdropRef.current;
		if (!section || !backdrop) return;

		const finePointer = window.matchMedia(
			"(hover: hover) and (pointer: fine)",
		).matches;
		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (!finePointer || reducedMotion) return;

		let targetX = 68;
		let targetY = 36;
		let currentX = 68;
		let currentY = 36;
		let rafId = 0;

		const animate = () => {
			currentX += (targetX - currentX) * 0.08;
			currentY += (targetY - currentY) * 0.08;
			backdrop.style.setProperty("--spot-x", `${currentX.toFixed(2)}%`);
			backdrop.style.setProperty("--spot-y", `${currentY.toFixed(2)}%`);

			if (geoRef.current) {
				const offsetX = ((currentX - 50) / 50) * -14;
				const offsetY = ((currentY - 50) / 50) * -10;
				geoRef.current.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
			}

			if (
				Math.abs(targetX - currentX) > 0.05 ||
				Math.abs(targetY - currentY) > 0.05
			) {
				rafId = window.requestAnimationFrame(animate);
			} else {
				rafId = 0;
			}
		};

		const schedule = () => {
			if (!rafId) {
				rafId = window.requestAnimationFrame(animate);
			}
		};

		const onPointerMove = (event: PointerEvent) => {
			const rect = section.getBoundingClientRect();
			if (rect.width === 0 || rect.height === 0) return;
			targetX = ((event.clientX - rect.left) / rect.width) * 100;
			targetY = ((event.clientY - rect.top) / rect.height) * 100;
			schedule();
		};

		const onPointerLeave = () => {
			targetX = 68;
			targetY = 36;
			schedule();
		};

		section.addEventListener("pointermove", onPointerMove, { passive: true });
		section.addEventListener("pointerleave", onPointerLeave, { passive: true });

		return () => {
			section.removeEventListener("pointermove", onPointerMove);
			section.removeEventListener("pointerleave", onPointerLeave);
			if (rafId) window.cancelAnimationFrame(rafId);
		};
	}, []);

	const quickLinks = [
		{ href: portfolio.links.resume, label: ui.hero.resume },
		{ href: portfolio.links.github, label: ui.hero.github },
		{ href: portfolio.links.linkedIn, label: ui.hero.linkedIn },
	] as const;

	return (
		<section
			ref={sectionRef}
			id="top"
			aria-labelledby="hero-heading"
			className="relative overflow-hidden lg:flex lg:min-h-[min(calc(100svh-4.5rem),46rem)] lg:items-center"
		>
			<div ref={backdropRef} aria-hidden className="hero-backdrop">
				<div className="hero-grid" />
				<div className="hero-spotlight" />
				<div className="pointer-events-none absolute -top-24 -right-24 hidden size-[540px] md:block lg:top-1/2 lg:-right-16 lg:size-[620px] lg:-translate-y-1/2">
					<svg
						ref={geoRef}
						aria-hidden="true"
						viewBox="0 0 600 600"
						fill="none"
						className="size-full text-text-primary opacity-[0.06] will-change-transform"
					>
						<g className="geo-orbit-reverse">
							<circle
								cx="300"
								cy="300"
								r="260"
								stroke="currentColor"
								strokeWidth="1"
								strokeDasharray="12 10"
							/>
							<circle cx="560" cy="300" r="3" fill="currentColor" />
						</g>
						<g className="geo-orbit">
							<circle
								cx="300"
								cy="300"
								r="185"
								stroke="currentColor"
								strokeWidth="1"
								strokeDasharray="4 6"
							/>
							<circle cx="300" cy="115" r="2.5" fill="currentColor" />
						</g>
						<circle
							cx="300"
							cy="300"
							r="110"
							stroke="currentColor"
							strokeWidth="1"
						/>
						<line
							x1="40"
							y1="300"
							x2="560"
							y2="300"
							stroke="currentColor"
							strokeWidth="1"
							opacity="0.6"
						/>
						<line
							x1="300"
							y1="40"
							x2="300"
							y2="560"
							stroke="currentColor"
							strokeWidth="1"
							opacity="0.6"
						/>
						<circle cx="300" cy="300" r="3.5" fill="currentColor" />
					</svg>
				</div>
			</div>

			<div className="portfolio-column relative py-16 md:py-24 lg:py-20">
				<div className="stagger-children max-w-3xl">
					<p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-border-subtle bg-surface-overlay/85 px-3.5 py-1.5 text-xs text-text-muted backdrop-blur-sm">
						<span aria-hidden className="status-dot size-2 shrink-0">
							<span className="size-1.5 rounded-full bg-accent-status" />
						</span>
						<span className="font-medium text-text-primary">
							{ui.hero.status}
						</span>
						<span aria-hidden className="text-text-faint">
							·
						</span>
						<span>{ui.hero.workArrangement}</span>
					</p>

					<h1
						id="hero-heading"
						className="editorial-display mt-7 text-balance text-4xl text-text-primary sm:text-5xl md:text-[3.5rem] md:leading-[1.06]"
					>
						{portfolio.heroSubtitle}
					</h1>

					<p className="mt-6 max-w-xl text-pretty text-base text-text-muted leading-relaxed md:text-lg">
						{portfolio.heroSupportingText}
					</p>

					<div className="mt-7 flex items-center gap-4">
						<span
							aria-hidden
							className="signature-line h-px w-8 shrink-0 bg-border-strong"
						/>
						<div className="flex flex-col">
							<span className="font-medium text-sm text-text-primary leading-snug">
								{portfolio.name}
							</span>
							<span className="text-text-faint text-xs leading-snug">
								{portfolio.headline} · {portfolio.location}
							</span>
						</div>
					</div>

					<div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
						<a
							href="#projects"
							className={`pressable group inline-flex min-h-12 items-center gap-3 rounded-full bg-text-primary px-6 font-medium text-sm text-surface-base hover:opacity-90 ${focusRing}`}
						>
							{ui.hero.viewProjects}
							<span aria-hidden className="arrow-down">
								↓
							</span>
						</a>
						<a
							href="#contact"
							className={`editorial-link group inline-flex min-h-12 items-center gap-2 font-medium text-sm ${focusRing}`}
						>
							{ui.hero.emailMe}
							<span aria-hidden className="arrow-up-right text-text-faint">
								↗
							</span>
						</a>
					</div>

					<ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
						{quickLinks.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
									className={`editorial-link group inline-flex min-h-11 items-center gap-1.5 text-text-muted hover:text-text-primary hover:opacity-100 ${focusRing}`}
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
				</div>
			</div>
		</section>
	);
}
