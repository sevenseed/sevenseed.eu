import clsx from "clsx";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const base =
	"inline-flex items-center justify-center gap-2 rounded-sm px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40";

const styles = {
	seed: "bg-seed-500 text-white hover:bg-seed-400 focus-visible:outline-seed-500",
	navy: "bg-navy-900 text-white hover:bg-navy-700 focus-visible:outline-navy-900",
	ghost: "border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white",
	outline:
		"border border-seed-500/40 text-seed-600 hover:border-seed-500 hover:bg-seed-50 focus-visible:outline-seed-500",
};

type ButtonProps = { variant?: keyof typeof styles } & (
	| ComponentPropsWithoutRef<typeof Link>
	| (ComponentPropsWithoutRef<"button"> & { href?: undefined })
);

export function Button({ variant = "seed", className, ...props }: ButtonProps) {
	const classes = clsx(base, styles[variant], className);

	return typeof props.href === "undefined" ? (
		<button className={classes} {...props} />
	) : (
		<Link className={classes} {...props} />
	);
}
