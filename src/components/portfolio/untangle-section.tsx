import { useEffect, useRef, useState } from "react";

import { useLocaleContent } from "./locale-context";

type Point = [number, number];

const STRAND_COUNT = 7;
const SAMPLE_POINTS = 7;

// Ordered parallel horizontal strands (normalized 0..1000 x 0..320)
const ORDERED_STRANDS: Point[][] = Array.from(
	{ length: STRAND_COUNT },
	(_, row) => {
		const y = 40 + row * 40;
		return Array.from({ length: SAMPLE_POINTS }, (_, col) => [
			(col / (SAMPLE_POINTS - 1)) * 1000,
			y,
		]);
	},
);

// Deterministic organic tangled curves before scroll resolves them
const TANGLED_STRANDS: Point[][] = ORDERED_STRANDS.map((strand, row) =>
	strand.map(([x, y], col) => {
		const edgeWeight = Math.sin((col / (SAMPLE_POINTS - 1)) * Math.PI);
		const waveA = Math.sin(row * 1.7 + col * 1.25) * 95 * edgeWeight;
		const waveB = Math.cos(row * 2.3 - col * 0.9) * 55 * edgeWeight;
		const shiftX = Math.sin(row * 1.4 + col * 1.1) * 32 * edgeWeight;
		return [
			Math.max(0, Math.min(1000, x + shiftX)),
			Math.max(18, Math.min(302, y + waveA + waveB)),
		];
	}),
);

function smoothstep(edge0: number, edge1: number, x: number): number {
	const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
	return t * t * (3 - 2 * t);
}

function buildSmoothPath(points: Point[]): string {
	if (points.length < 2) return "";
	let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
	for (let i = 0; i < points.length - 1; i++) {
		const p0 = points[Math.max(0, i - 1)];
		const p1 = points[i];
		const p2 = points[i + 1];
		const p3 = points[Math.min(points.length - 1, i + 2)];
		const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
		const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
		const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
		const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
		d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
	}
	return d;
}

const STRONG_INDICES = new Set([1, 3, 5]);

export function UntangleSection() {
	const { locale } = useLocaleContent();
	const sectionRef = useRef<HTMLElement | null>(null);
	const [progress, setProgress] = useState(0);
	const [reducedMotion, setReducedMotion] = useState(false);

	useEffect(() => {
		const prefersReduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (prefersReduced) {
			setReducedMotion(true);
			setProgress(1);
			return;
		}

		let rafId = 0;
		const update = () => {
			rafId = 0;
			const el = sectionRef.current;
			if (!el) return;
			const rect = el.getBoundingClientRect();
			const scrollable = rect.height - window.innerHeight;
			if (scrollable <= 0) {
				setProgress(1);
				return;
			}
			const raw = -rect.top / scrollable;
			setProgress(Math.max(0, Math.min(1, raw)));
		};

		const onScroll = () => {
			if (!rafId) {
				rafId = window.requestAnimationFrame(update);
			}
		};

		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });

		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
			if (rafId) window.cancelAnimationFrame(rafId);
		};
	}, []);

	const t = reducedMotion ? 1 : smoothstep(0.08, 0.86, progress);
	const captionAOpacity = reducedMotion
		? 0
		: 1 - smoothstep(0.28, 0.56, progress);
	const captionBOpacity = reducedMotion ? 1 : smoothstep(0.46, 0.78, progress);
	const pulseOpacity = smoothstep(0.65, 0.96, t);

	const paths = ORDERED_STRANDS.map((ordered, row) => {
		const tangled = TANGLED_STRANDS[row];
		const blended: Point[] = ordered.map(([ox, oy], col) => [
			tangled[col][0] + (ox - tangled[col][0]) * t,
			tangled[col][1] + (oy - tangled[col][1]) * t,
		]);
		return {
			d: buildSmoothPath(blended),
			endPoint: blended[blended.length - 1],
			startPoint: blended[0],
			strong: STRONG_INDICES.has(row),
			duration: 2.8 + (row % 3) * 0.65,
			delay: row * 0.35,
		};
	});

	const copy =
		locale === "es"
			? {
					before: "De flujos complejos y requisitos ambiguos.",
					after: "A productos claros que se sienten bien al usar.",
				}
			: {
					before: "From complex flows and shifting requirements.",
					after: "To clear products that feel good to use.",
				};

	return (
		<section
			ref={sectionRef}
			aria-label={copy.after}
			className={
				reducedMotion
					? "border-border-subtle border-t py-16 md:py-24"
					: "relative h-[180svh] border-border-subtle border-t"
			}
		>
			<div
				className={
					reducedMotion
						? "portfolio-column"
						: "sticky top-16 flex h-[min(calc(100svh-4rem),46rem)] items-center"
				}
			>
				<div className="portfolio-column w-full">
					<div className="grid items-center gap-10 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)] lg:gap-14">
						<div className="relative grid min-h-[7rem] items-center">
							<p
								aria-hidden={captionAOpacity < 0.05}
								className="editorial-display col-start-1 row-start-1 text-balance text-2xl text-text-faint sm:text-3xl md:text-4xl"
								style={{
									opacity: captionAOpacity,
									transform: `translateY(${(1 - captionAOpacity) * -14}px)`,
									filter: `blur(${(1 - captionAOpacity) * 5}px)`,
								}}
							>
								{copy.before}
							</p>
							<h2
								className="editorial-display col-start-1 row-start-1 text-balance text-2xl text-text-primary sm:text-3xl md:text-4xl"
								style={{
									opacity: captionBOpacity,
									transform: `translateY(${(1 - captionBOpacity) * 14}px)`,
									filter: `blur(${(1 - captionBOpacity) * 5}px)`,
								}}
							>
								{copy.after}
							</h2>
						</div>

						<div className="w-full overflow-visible">
							<svg
								aria-hidden="true"
								viewBox="0 0 1000 320"
								fill="none"
								className="h-auto w-full overflow-visible"
							>
								{paths.map((strand, index) => (
									<g
										key={ORDERED_STRANDS[index][0][1]}
										className={
											strand.strong ? "text-text-primary" : "text-text-faint"
										}
									>
										<path
											d={strand.d}
											stroke="currentColor"
											strokeWidth={strand.strong ? 1.5 : 1.1}
											opacity={strand.strong ? 0.72 : 0.4}
											vectorEffect="non-scaling-stroke"
										/>
										{!reducedMotion ? (
											<path
												d={strand.d}
												pathLength={1}
												stroke="currentColor"
												strokeWidth={2.2}
												strokeLinecap="round"
												className="strand-pulse"
												style={{
													opacity: pulseOpacity,
													animationDuration: `${strand.duration}s`,
													animationDelay: `${strand.delay}s`,
												}}
												vectorEffect="non-scaling-stroke"
											/>
										) : null}
										<circle
											cx={strand.startPoint[0]}
											cy={strand.startPoint[1]}
											r={strand.strong ? 3 : 2}
											fill="currentColor"
											opacity={0.35 + t * 0.5}
										/>
										<circle
											cx={strand.endPoint[0]}
											cy={strand.endPoint[1]}
											r={strand.strong ? 3 : 2}
											fill="currentColor"
											opacity={0.35 + t * 0.5}
										/>
									</g>
								))}
							</svg>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
