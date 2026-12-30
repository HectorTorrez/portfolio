import { Minus, StickyNote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { focusRing } from "./focus-ring";
import { useLocaleContent } from "./locale-context";

const DRAFT_STORAGE_KEY = "portfolio-note-draft";
/** Mail clients start truncating mailto links past ~2,000 characters */
const MAX_NOTE_LENGTH = 1200;

function readDraft(): string {
	try {
		return localStorage.getItem(DRAFT_STORAGE_KEY) ?? "";
	} catch {
		return "";
	}
}

function writeDraft(value: string): void {
	try {
		if (value) {
			localStorage.setItem(DRAFT_STORAGE_KEY, value);
		} else {
			localStorage.removeItem(DRAFT_STORAGE_KEY);
		}
	} catch {
		// Storage can be blocked; the note still works for this visit
	}
}

type FloatingNoteProps = {
	isOpen: boolean;
	onOpen: () => void;
	onClose: () => void;
};

/** A small floating note, modeled on Jotlet: always at hand, saves itself. */
export function FloatingNote({ isOpen, onOpen, onClose }: FloatingNoteProps) {
	const { portfolio, ui } = useLocaleContent();
	const [note, setNote] = useState("");
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const openButtonRef = useRef<HTMLButtonElement>(null);
	const wasOpenRef = useRef(false);

	useEffect(() => {
		setNote(readDraft());
	}, []);

	useEffect(() => {
		if (isOpen) {
			const textarea = textareaRef.current;
			textarea?.focus();
			textarea?.setSelectionRange(textarea.value.length, textarea.value.length);
		} else if (wasOpenRef.current) {
			openButtonRef.current?.focus({ preventScroll: true });
		}
		wasOpenRef.current = isOpen;
	}, [isOpen]);

	const hasNote = note.trim().length > 0;

	const handleSend = () => {
		if (!hasNote) {
			return;
		}
		const subject = encodeURIComponent(ui.note.emailSubject);
		const body = encodeURIComponent(note.trim());
		window.location.href = `mailto:${portfolio.links.email}?subject=${subject}&body=${body}`;
	};

	if (!isOpen) {
		return (
			<button
				ref={openButtonRef}
				type="button"
				onClick={onOpen}
				className={`glass-pill pressable fixed right-4 bottom-4 z-30 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl px-4 font-medium text-[14px] text-text-primary sm:right-6 sm:bottom-6 ${focusRing}`}
			>
				<StickyNote aria-hidden className="size-4 text-text-muted" />
				{ui.note.open}
			</button>
		);
	}

	return (
		<section
			aria-label={ui.note.title}
			className="glass-modal fixed right-4 bottom-4 z-30 flex w-[min(20rem,calc(100vw-2rem))] flex-col rounded-2xl sm:right-6 sm:bottom-6"
		>
			<div className="flex items-center justify-between pt-1 pr-1 pl-4">
				<h2 className="font-medium text-[14px] text-text-primary">
					{ui.note.title}
				</h2>
				<button
					type="button"
					onClick={onClose}
					aria-label={ui.note.close}
					title={ui.note.close}
					className={`pressable inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-text-muted hover:text-text-primary ${focusRing}`}
				>
					<Minus aria-hidden className="size-4" />
				</button>
			</div>

			<textarea
				ref={textareaRef}
				value={note}
				maxLength={MAX_NOTE_LENGTH}
				rows={6}
				aria-label={ui.note.title}
				placeholder={ui.note.placeholder}
				onChange={(event) => {
					setNote(event.target.value);
					writeDraft(event.target.value);
				}}
				onKeyDown={(event) => {
					if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
						event.preventDefault();
						handleSend();
					}
				}}
				className="w-full resize-none bg-transparent px-4 py-1 text-[16px] text-text-primary leading-[1.5] placeholder:text-text-faint focus:outline-none sm:text-[15px]"
			/>

			<div className="flex items-center justify-between gap-3 p-3 pl-4">
				<p className="text-[12.5px] text-text-faint leading-[1.35]">
					{ui.note.savedHint}
				</p>
				<button
					type="button"
					onClick={handleSend}
					disabled={!hasNote}
					className={`note-send pressable inline-flex h-10 shrink-0 cursor-pointer items-center rounded-lg px-3.5 font-medium text-[14px] ${focusRing}`}
				>
					{ui.note.send}
				</button>
			</div>
		</section>
	);
}
