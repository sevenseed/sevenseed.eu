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
				"text-sm font-semibold",
				tone === "dark" ? "text-seed-300" : "text-seed-500",
				className,
			)}
		>
			{children}
		</p>
	);
}
