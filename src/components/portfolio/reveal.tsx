import {
	type CSSProperties,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";

type RevealProps = {
	children: ReactNode;
	delay?: number;
	className?: string;
};

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
	const ref = useRef<HTMLDivElement | null>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;

		if (
			window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
			!("IntersectionObserver" in window)
		) {
			setVisible(true);
			return;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setVisible(true);
						observer.unobserve(entry.target);
					}
				}
			},
			{
				threshold: 0.08,
				rootMargin: "0px 0px -36px 0px",
			},
		);

		observer.observe(node);
		return () => observer.disconnect();
	}, []);

	const style =
		delay > 0
			? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
			: undefined;

	return (
		<div
			ref={ref}
			data-visible={visible ? "true" : "false"}
			style={style}
			className={`reveal-item ${className}`.trim()}
		>
			{children}
		</div>
	);
}
