import { useEffect, useRef } from "react";

type Vec3 = [number, number, number];

function project(
	x: number,
	y: number,
	z: number,
	rotY: number,
	rotX: number,
	radius: number,
	cx: number,
	cy: number,
) {
	const cosY = Math.cos(rotY);
	const sinY = Math.sin(rotY);
	const x1 = x * cosY - z * sinY;
	const z1 = x * sinY + z * cosY;

	const cosX = Math.cos(rotX);
	const sinX = Math.sin(rotX);
	const y2 = y * cosX - z1 * sinX;
	const z2 = y * sinX + z1 * cosX;

	const perspective = 3.2 / (3.2 - z2 * 0.55);
	return {
		sx: cx + x1 * radius * perspective,
		sy: cy + y2 * radius * perspective,
		z: z2,
	};
}

function latLonToVec3(latDeg: number, lonDeg: number): Vec3 {
	const lat = (latDeg * Math.PI) / 180;
	const lon = (lonDeg * Math.PI) / 180;
	return [
		Math.cos(lat) * Math.sin(lon),
		-Math.sin(lat),
		Math.cos(lat) * Math.cos(lon),
	];
}

function slerp(a: Vec3, b: Vec3, t: number, lift = 0): Vec3 {
	const dot = Math.max(
		-1,
		Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]),
	);
	const omega = Math.acos(dot);
	const sinOmega = Math.sin(omega);
	let x: number;
	let y: number;
	let z: number;

	if (sinOmega < 1e-4) {
		x = a[0] + (b[0] - a[0]) * t;
		y = a[1] + (b[1] - a[1]) * t;
		z = a[2] + (b[2] - a[2]) * t;
	} else {
		const s0 = Math.sin((1 - t) * omega) / sinOmega;
		const s1 = Math.sin(t * omega) / sinOmega;
		x = a[0] * s0 + b[0] * s1;
		y = a[1] * s0 + b[1] * s1;
		z = a[2] * s0 + b[2] * s1;
	}

	const altitude = 1 + Math.sin(Math.PI * t) * lift;
	return [x * altitude, y * altitude, z * altitude];
}

// Fibonacci sphere points for crisp architectural dot-field
const DOTS: Vec3[] = Array.from({ length: 180 }, (_, i) => {
	const goldenAngle = Math.PI * (3 - Math.sqrt(5));
	const y = 1 - (i / 179) * 2;
	const r = Math.sqrt(Math.max(0, 1 - y * y));
	const theta = goldenAngle * i;
	return [Math.cos(theta) * r, y, Math.sin(theta) * r];
});

// Hub node + remote collaboration arcs (El Salvador -> US hubs)
const HUB = latLonToVec3(13.7, -89.2);
const TARGETS: Vec3[] = [
	latLonToVec3(32.75, -97.0), // Grand Prairie, TX
	latLonToVec3(37.77, -122.4), // San Francisco
	latLonToVec3(40.71, -74.0), // New York
	latLonToVec3(25.76, -80.19), // Miami
	latLonToVec3(47.6, -122.33), // Seattle
];

export function HeroCanvas() {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		let width = 0;
		let height = 0;
		let dpr = 1;

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = rect.width;
			height = rect.height;
			canvas.width = Math.max(1, Math.floor(width * dpr));
			canvas.height = Math.max(1, Math.floor(height * dpr));
		};

		resize();
		const resizeObserver = new ResizeObserver(resize);
		resizeObserver.observe(canvas);

		// Start oriented toward the Americas
		let rotY = 1.48;
		let rotX = 0.24;
		let velY = 0;
		let velX = 0;
		let dragging = false;
		let lastX = 0;
		let lastY = 0;

		const onPointerDown = (e: PointerEvent) => {
			dragging = true;
			lastX = e.clientX;
			lastY = e.clientY;
			velY = 0;
			velX = 0;
			canvas.setPointerCapture(e.pointerId);
		};

		const onPointerMove = (e: PointerEvent) => {
			if (!dragging) return;
			const dx = e.clientX - lastX;
			const dy = e.clientY - lastY;
			lastX = e.clientX;
			lastY = e.clientY;
			velY = dx * 0.0055;
			velX = dy * 0.0045;
			rotY += velY;
			rotX = Math.max(-0.85, Math.min(0.85, rotX + velX));
		};

		const onPointerUp = (e: PointerEvent) => {
			dragging = false;
			if (canvas.hasPointerCapture(e.pointerId)) {
				canvas.releasePointerCapture(e.pointerId);
			}
		};

		canvas.addEventListener("pointerdown", onPointerDown);
		canvas.addEventListener("pointermove", onPointerMove);
		canvas.addEventListener("pointerup", onPointerUp);
		canvas.addEventListener("pointercancel", onPointerUp);

		let rafId = 0;
		const startTime = performance.now();

		const draw = (now: number) => {
			const elapsed = (now - startTime) * 0.001;
			if (!dragging && !reducedMotion) {
				velY *= 0.94;
				velX *= 0.94;
				rotY += 0.0022 + velY;
				rotX = Math.max(-0.85, Math.min(0.85, rotX + velX));
			}

			const isDark = document.documentElement.dataset.theme === "dark";
			const fg = isDark ? "244, 244, 245" : "24, 24, 27";
			const accent = isDark ? "74, 222, 128" : "22, 163, 74";

			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, height);

			const radius = Math.min(width * 0.36, height * 0.42, 260);
			const cx = width >= 1024 ? width * 0.68 : width * 0.54;
			const cy = height * 0.5;

			// Subtle outer orbital halo
			ctx.beginPath();
			ctx.arc(cx, cy, radius * 1.06, 0, Math.PI * 2);
			ctx.strokeStyle = `rgba(${fg}, ${isDark ? 0.08 : 0.07})`;
			ctx.lineWidth = 1;
			ctx.stroke();

			// Latitude rings
			for (const latDeg of [-45, -20, 0, 20, 45]) {
				ctx.beginPath();
				let started = false;
				for (let lon = 0; lon <= 360; lon += 6) {
					const [x, y, z] = latLonToVec3(latDeg, lon);
					const p = project(x, y, z, rotY, rotX, radius, cx, cy);
					if (p.z > -0.15) {
						if (!started) {
							ctx.moveTo(p.sx, p.sy);
							started = true;
						} else {
							ctx.lineTo(p.sx, p.sy);
						}
					} else {
						started = false;
					}
				}
				ctx.strokeStyle = `rgba(${fg}, ${latDeg === 0 ? (isDark ? 0.14 : 0.12) : isDark ? 0.07 : 0.06})`;
				ctx.lineWidth = latDeg === 0 ? 1.1 : 0.8;
				ctx.stroke();
			}

			// Longitude meridians
			for (let lon = 0; lon < 180; lon += 30) {
				ctx.beginPath();
				let started = false;
				for (let lat = -90; lat <= 90; lat += 6) {
					const [x, y, z] = latLonToVec3(lat, lon);
					const p = project(x, y, z, rotY, rotX, radius, cx, cy);
					if (p.z > -0.15) {
						if (!started) {
							ctx.moveTo(p.sx, p.sy);
							started = true;
						} else {
							ctx.lineTo(p.sx, p.sy);
						}
					} else {
						started = false;
					}
				}
				ctx.strokeStyle = `rgba(${fg}, ${isDark ? 0.065 : 0.055})`;
				ctx.lineWidth = 0.8;
				ctx.stroke();
			}

			// Fibonacci dot lattice
			for (const [x, y, z] of DOTS) {
				const p = project(x, y, z, rotY, rotX, radius, cx, cy);
				const depth = (p.z + 1) * 0.5;
				if (depth < 0.18) continue;
				const alpha = (isDark ? 0.08 : 0.06) + depth * (isDark ? 0.34 : 0.28);
				const r = 0.9 + depth * 1.1;
				ctx.beginPath();
				ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(${fg}, ${alpha.toFixed(3)})`;
				ctx.fill();
			}

			// Animated great-circle arcs from hub to targets
			TARGETS.forEach((target, idx) => {
				ctx.beginPath();
				let started = false;
				const steps = 36;
				for (let i = 0; i <= steps; i++) {
					const t = i / steps;
					const [ax, ay, az] = slerp(HUB, target, t, 0.22);
					const p = project(ax, ay, az, rotY, rotX, radius, cx, cy);
					if (p.z > -0.25) {
						if (!started) {
							ctx.moveTo(p.sx, p.sy);
							started = true;
						} else {
							ctx.lineTo(p.sx, p.sy);
						}
					} else {
						started = false;
					}
				}
				ctx.strokeStyle = `rgba(${fg}, ${isDark ? 0.26 : 0.22})`;
				ctx.lineWidth = 1.15;
				ctx.stroke();

				// Traveling signal pulse along arc
				if (!reducedMotion) {
					const pulseT = (elapsed * 0.28 + idx * 0.21) % 1;
					const [px, py, pz] = slerp(HUB, target, pulseT, 0.22);
					const pp = project(px, py, pz, rotY, rotX, radius, cx, cy);
					if (pp.z > -0.1) {
						ctx.beginPath();
						ctx.arc(pp.sx, pp.sy, 2.3, 0, Math.PI * 2);
						ctx.fillStyle = `rgba(${fg}, 0.92)`;
						ctx.fill();
					}
				}

				// Target endpoint dot
				const tp = project(
					target[0],
					target[1],
					target[2],
					rotY,
					rotX,
					radius,
					cx,
					cy,
				);
				if (tp.z > -0.1) {
					ctx.beginPath();
					ctx.arc(tp.sx, tp.sy, 2.5, 0, Math.PI * 2);
					ctx.fillStyle = `rgba(${fg}, 0.78)`;
					ctx.fill();
				}
			});

			// Primary Hub pulse (El Salvador)
			const hp = project(HUB[0], HUB[1], HUB[2], rotY, rotX, radius, cx, cy);
			if (hp.z > -0.15) {
				if (!reducedMotion) {
					const ringT = (elapsed * 0.7) % 1;
					ctx.beginPath();
					ctx.arc(hp.sx, hp.sy, 4 + ringT * 14, 0, Math.PI * 2);
					ctx.strokeStyle = `rgba(${accent}, ${(1 - ringT) * 0.55})`;
					ctx.lineWidth = 1.2;
					ctx.stroke();
				}
				ctx.beginPath();
				ctx.arc(hp.sx, hp.sy, 3.8, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(${accent}, 0.95)`;
				ctx.fill();
			}

			if (!reducedMotion) {
				rafId = window.requestAnimationFrame(draw);
			}
		};

		rafId = window.requestAnimationFrame(draw);

		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			resizeObserver.disconnect();
			canvas.removeEventListener("pointerdown", onPointerDown);
			canvas.removeEventListener("pointermove", onPointerMove);
			canvas.removeEventListener("pointerup", onPointerUp);
			canvas.removeEventListener("pointercancel", onPointerUp);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
		/>
	);
}
