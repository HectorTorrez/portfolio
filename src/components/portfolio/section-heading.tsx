type SectionHeadingProps = {
	id: string;
	children: React.ReactNode;
	description?: string;
};

export function SectionHeading({
	id,
	children,
	description,
}: SectionHeadingProps) {
	return (
		<div className="mb-4">
			<h2 id={id} className="font-medium text-[13px] text-text-faint">
				{children}
			</h2>
			{description ? (
				<p className="mt-1 text-sm text-text-muted leading-relaxed">
					{description}
				</p>
			) : null}
		</div>
	);
}
