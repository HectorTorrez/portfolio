import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";

type SocialId = "x" | "linkedin" | "github" | "resume" | "email";

type SocialLinksBarProps = {
	onCopySound?: () => void;
};

const CARD_WIDTH = 288;
const CARD_GAP = 10;
const AVATAR_URL = "https://github.com/HectorTorrez.png?size=128";
const DEFAULT_GITHUB_STATS = { repos: 10, followers: 11 };

export function SocialLinksBar({ onCopySound }: SocialLinksBarProps) {
	const { locale, portfolio, ui } = useLocaleContent();
	const [activeId, setActiveId] = useState<SocialId | null>(null);
	const [lastId, setLastId] = useState<SocialId>("github");
	const [coords, setCoords] = useState({
		x: 0,
		y: 0,
		placement: "bottom" as "top" | "bottom",
	});
	const [copied, setCopied] = useState(false);
	const [avatarFailed, setAvatarFailed] = useState(false);
	const [githubStats, setGithubStats] = useState(DEFAULT_GITHUB_STATS);

	const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const copyResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		const controller = new AbortController();
		fetch("https://api.github.com/users/HectorTorrez", {
			signal: controller.signal,
		})
			.then((res) => (res.ok ? res.json() : null))
			.then((data) => {
				if (
					data &&
					typeof data.public_repos === "number" &&
					typeof data.followers === "number"
				) {
					setGithubStats({
						repos: data.public_repos,
						followers: data.followers,
					});
				}
			})
			.catch(() => {});

		return () => {
			controller.abort();
			if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
			if (copyResetRef.current) clearTimeout(copyResetRef.current);
		};
	}, []);

	const showCardFor = (id: SocialId, target: HTMLElement) => {
		if (hideTimeoutRef.current) {
			clearTimeout(hideTimeoutRef.current);
			hideTimeoutRef.current = null;
		}
		const rect = target.getBoundingClientRect();
		const maxLeft = Math.max(12, window.innerWidth - CARD_WIDTH - 12);
		const left = Math.min(Math.max(12, rect.left), maxLeft);
		const spaceBelow = window.innerHeight - rect.bottom;
		const placement = spaceBelow >= 175 ? "bottom" : "top";
		const top =
			placement === "bottom" ? rect.bottom + CARD_GAP : rect.top - CARD_GAP;

		setCoords({ x: left, y: top, placement });
		setLastId(id);
		setActiveId(id);
	};

	const scheduleHide = () => {
		if (hideTimeoutRef.current) {
			clearTimeout(hideTimeoutRef.current);
		}
		hideTimeoutRef.current = setTimeout(() => {
			setActiveId(null);
		}, 90);
	};

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(portfolio.links.email);
			setCopied(true);
			onCopySound?.();
		} catch {
			window.location.href = `mailto:${portfolio.links.email}`;
		}

		if (copyResetRef.current) clearTimeout(copyResetRef.current);
		copyResetRef.current = setTimeout(() => setCopied(false), 2000);
	};

	const handlePointerEnter = (
		id: SocialId,
		event: React.PointerEvent<HTMLElement>,
	) => {
		if (event.pointerType !== "mouse") return;
		showCardFor(id, event.currentTarget);
	};

	const isEs = locale === "es";
	const currentJob = portfolio.experience[0];
	const previewId = activeId ?? lastId;
	const isVisible = activeId !== null;
	const isTop = coords.placement === "top";

	return (
		<>
			<ul
				aria-label={ui.sections.contact}
				className="flex flex-wrap items-center gap-x-6 gap-y-1"
			>
				<li>
					<a
						href={portfolio.links.linkedIn}
						target="_blank"
						rel="noopener noreferrer"
						onPointerEnter={(e) => handlePointerEnter("linkedin", e)}
						onPointerLeave={scheduleHide}
						onFocus={(e) => showCardFor("linkedin", e.currentTarget)}
						onBlur={scheduleHide}
						className={`social-link inline-flex min-h-11 items-center text-[14px] ${focusRing}`}
					>
						<span className="social-link-label">
							{ui.contact.linkedInProfile}
						</span>
						<ArrowUpRight aria-hidden className="social-link-glyph size-3.5" />
						<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
					</a>
				</li>

				<li>
					<a
						href={portfolio.links.github}
						target="_blank"
						rel="noopener noreferrer"
						onPointerEnter={(e) => handlePointerEnter("github", e)}
						onPointerLeave={scheduleHide}
						onFocus={(e) => showCardFor("github", e.currentTarget)}
						onBlur={scheduleHide}
						className={`social-link inline-flex min-h-11 items-center text-[14px] ${focusRing}`}
					>
						<span className="social-link-label">
							{ui.contact.githubProfile}
						</span>
						<ArrowUpRight aria-hidden className="social-link-glyph size-3.5" />
						<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
					</a>
				</li>

				<li>
					<a
						href={portfolio.links.x}
						target="_blank"
						rel="noopener noreferrer"
						onPointerEnter={(e) => handlePointerEnter("x", e)}
						onPointerLeave={scheduleHide}
						onFocus={(e) => showCardFor("x", e.currentTarget)}
						onBlur={scheduleHide}
						className={`social-link inline-flex min-h-11 items-center text-[14px] ${focusRing}`}
					>
						<span className="social-link-label">X</span>
						<ArrowUpRight aria-hidden className="social-link-glyph size-3.5" />
						<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
					</a>
				</li>

				<li>
					<a
						href={portfolio.links.resume}
						target="_blank"
						rel="noopener noreferrer"
						onPointerEnter={(e) => handlePointerEnter("resume", e)}
						onPointerLeave={scheduleHide}
						onFocus={(e) => showCardFor("resume", e.currentTarget)}
						onBlur={scheduleHide}
						className={`social-link inline-flex min-h-11 items-center text-[14px] ${focusRing}`}
					>
						<span className="social-link-label">{ui.contact.resume}</span>
						<ArrowUpRight aria-hidden className="social-link-glyph size-3.5" />
						<span className="sr-only"> {ui.a11y.opensInNewTab}</span>
					</a>
				</li>

				<li>
					<button
						type="button"
						data-copied={copied ? "true" : "false"}
						onClick={handleCopyEmail}
						onPointerEnter={(e) => handlePointerEnter("email", e)}
						onPointerLeave={scheduleHide}
						onFocus={(e) => showCardFor("email", e.currentTarget)}
						onBlur={scheduleHide}
						aria-label={
							copied
								? ui.copyEmail.copiedAria
								: ui.copyEmail.copyAria(portfolio.links.email)
						}
						className={`social-link pressable inline-flex min-h-11 cursor-pointer items-center text-[14px] ${
							copied ? "text-text-primary" : ""
						} ${focusRing}`}
					>
						<span className="ce-stack">
							<span className="ce-idle social-link-label">
								{ui.contact.email}
							</span>
							<span
								aria-hidden={!copied}
								className="ce-done inline-flex items-center gap-1 text-text-primary"
							>
								{ui.copyEmail.copied}
								<Check className="size-3.5" />
							</span>
						</span>
						{!copied ? (
							<Copy aria-hidden className="social-link-glyph size-3" />
						) : null}
						<span aria-live="polite" className="sr-only">
							{copied ? ui.copyEmail.copiedAria : ""}
						</span>
					</button>
				</li>
			</ul>

			{/* Minimal frosted hover preview card */}
			<div
				aria-hidden="true"
				data-visible={isVisible ? "true" : "false"}
				className="social-hover-card p-4"
				style={{
					transformOrigin: isTop ? "bottom left" : "top left",
					opacity: isVisible ? 1 : 0,
					visibility: isVisible ? "visible" : "hidden",
					transform: isTop
						? isVisible
							? `translate3d(${coords.x}px, ${coords.y}px, 0) translateY(-100%) scale(1)`
							: `translate3d(${coords.x}px, ${coords.y + 4}px, 0) translateY(-100%) scale(0.96)`
						: isVisible
							? `translate3d(${coords.x}px, ${coords.y}px, 0) scale(1)`
							: `translate3d(${coords.x}px, ${coords.y - 4}px, 0) scale(0.96)`,
				}}
			>
				{previewId === "email" ? (
					<div>
						<p className="text-[12px] text-text-faint">{ui.contact.email}</p>
						<p className="mt-1 truncate font-medium text-[15px] tracking-[-0.01em] text-text-primary">
							{portfolio.links.email}
						</p>
						<p className="mt-2 text-[13px] text-text-muted">
							{copied
								? ui.copyEmail.copied
								: isEs
									? "Clic para copiar"
									: "Click to copy"}
						</p>
					</div>
				) : (
					<div>
						<div className="flex items-center gap-3">
							<div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-hover font-medium text-[13px] text-text-primary">
								{previewId === "resume" ? (
									<FileText className="size-4 text-text-muted" />
								) : !avatarFailed ? (
									<img
										src={AVATAR_URL}
										alt=""
										width={44}
										height={44}
										onError={() => setAvatarFailed(true)}
										className="size-full object-cover"
									/>
								) : (
									<span>HT</span>
								)}
							</div>
							<div className="min-w-0">
								<p className="truncate font-medium text-[15px] leading-tight tracking-[-0.01em] text-text-primary">
									{portfolio.name}
								</p>
								<p className="mt-0.5 truncate text-[13px] text-text-faint">
									{previewId === "x"
										? "@hectortorrez00, x.com"
										: previewId === "github"
											? "HectorTorrez, github.com"
											: previewId === "linkedin"
												? "hector-torrez, linkedin.com"
												: "hector-torrez-cv.pdf"}
								</p>
							</div>
						</div>

						<p className="mt-3 text-[13px] text-text-muted">
							{previewId === "x"
								? isEs
									? "Software, producto y notas del camino"
									: "Software, product, and notes along the way"
								: previewId === "github"
									? isEs
										? `${githubStats.repos} repositorios, ${githubStats.followers} seguidores`
										: `${githubStats.repos} repositories, ${githubStats.followers} followers`
									: previewId === "linkedin"
										? currentJob
											? `${portfolio.headline} · ${currentJob.company}`
											: portfolio.headline
										: isEs
											? "Experiencia, proyectos y formación"
											: "Experience, projects, and education"}
						</p>
					</div>
				)}
			</div>
		</>
	);
}
