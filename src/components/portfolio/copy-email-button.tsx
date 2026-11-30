import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";

type CopyEmailButtonProps = {
	email: string;
	onCopySound?: () => void;
};

export function CopyEmailButton({ email, onCopySound }: CopyEmailButtonProps) {
	const { ui } = useLocaleContent();
	const [copied, setCopied] = useState(false);
	const [failed, setFailed] = useState(false);
	const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		return () => {
			if (resetTimeoutRef.current) {
				clearTimeout(resetTimeoutRef.current);
			}
		};
	}, []);

	const scheduleReset = () => {
		if (resetTimeoutRef.current) {
			clearTimeout(resetTimeoutRef.current);
		}
		resetTimeoutRef.current = setTimeout(() => {
			setCopied(false);
			setFailed(false);
		}, 2000);
	};

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setFailed(false);
			setCopied(true);
			onCopySound?.();
			scheduleReset();
		} catch {
			setCopied(false);
			setFailed(true);
			window.location.href = `mailto:${email}`;
			scheduleReset();
		}
	};

	const liveMessage = copied
		? ui.copyEmail.copiedAria
		: failed
			? ui.copyEmail.failedAria
			: "";

	return (
		<button
			type="button"
			data-copied={copied ? "true" : "false"}
			onClick={handleCopy}
			aria-label={
				copied ? ui.copyEmail.copiedAria : ui.copyEmail.copyAria(email)
			}
			className={`editorial-link pressable inline-flex min-h-11 cursor-pointer items-center text-[14px] ${
				copied ? "text-text-primary" : ""
			} ${focusRing}`}
		>
			<span className="ce-stack">
				<span className="ce-idle">{ui.contact.email}</span>
				<span
					aria-hidden={!copied}
					className="ce-done inline-flex items-center gap-1 text-text-primary"
				>
					{ui.copyEmail.copied}
					<Check className="size-3.5" />
				</span>
			</span>
			<span aria-live="polite" className="sr-only">
				{liveMessage}
			</span>
		</button>
	);
}
