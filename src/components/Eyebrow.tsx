import clsx from "clsx";
import { PropsWithChildren } from "react";

export default function Eyebrow({
	tone = "light",
	className,
	children,
}: PropsWithChildren<{ tone?: "light" | "dark"; className?: string }>) {
	return (
		<p
			className={clsx(
				"flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em]",
				tone === "dark" ? "text-seed-200" : "text-seed-500",
				className,
			)}
		>
			<span
				aria-hidden="true"
				className={clsx(
					"h-px w-8",
					tone === "dark" ? "bg-seed-300/60" : "bg-seed-500/50",
				)}
			/>
			{children}
		</p>
	);
}
