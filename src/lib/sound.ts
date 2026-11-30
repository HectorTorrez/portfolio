const SOUND_STORAGE_KEY = "portfolio-sound";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
	if (typeof window === "undefined") {
		return null;
	}
	const AudioContextCtor =
		window.AudioContext ||
		(window as unknown as { webkitAudioContext?: typeof AudioContext })
			.webkitAudioContext;
	if (!AudioContextCtor) {
		return null;
	}
	if (!audioCtx) {
		audioCtx = new AudioContextCtor();
	}
	if (audioCtx.state === "suspended") {
		audioCtx.resume().catch(() => {});
	}
	return audioCtx;
}

export function getStoredSoundEnabled(): boolean {
	if (typeof window === "undefined") {
		return true;
	}
	const stored = localStorage.getItem(SOUND_STORAGE_KEY);
	return stored === null ? true : stored === "on";
}

export function setStoredSoundEnabled(enabled: boolean): void {
	if (typeof window === "undefined") {
		return;
	}
	localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "on" : "off");
}

export type SoundKind = "tap" | "tab" | "copy" | "open";

export function playSound(kind: SoundKind, enabled: boolean): void {
	if (!enabled || typeof window === "undefined") {
		return;
	}
	if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
		return;
	}

	const ctx = getAudioContext();
	if (!ctx) {
		return;
	}

	try {
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();

		if (kind === "tab") {
			osc.type = "sine";
			osc.frequency.setValueAtTime(520, now);
			osc.frequency.exponentialRampToValueAtTime(360, now + 0.032);
			gain.gain.setValueAtTime(0.035, now);
			gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.036);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now);
			osc.stop(now + 0.04);
			return;
		}

		if (kind === "copy") {
			osc.type = "sine";
			osc.frequency.setValueAtTime(620, now);
			osc.frequency.exponentialRampToValueAtTime(880, now + 0.055);
			gain.gain.setValueAtTime(0.032, now);
			gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.07);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now);
			osc.stop(now + 0.075);
			return;
		}

		if (kind === "open") {
			osc.type = "triangle";
			osc.frequency.setValueAtTime(340, now);
			osc.frequency.exponentialRampToValueAtTime(540, now + 0.045);
			gain.gain.setValueAtTime(0.028, now);
			gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.055);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(now);
			osc.stop(now + 0.06);
			return;
		}

		// Subtle tactile tap
		osc.type = "sine";
		osc.frequency.setValueAtTime(440, now);
		osc.frequency.exponentialRampToValueAtTime(280, now + 0.025);
		gain.gain.setValueAtTime(0.024, now);
		gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.03);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + 0.035);
	} catch {
		// Ignore audio context errors when browser blocks autoplay
	}
}
