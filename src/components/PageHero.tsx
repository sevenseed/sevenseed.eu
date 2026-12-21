import { ReactNode } from "react";

import Eyebrow from "@/components/Eyebrow";
import { GridPattern } from "@/components/GridPattern";
import SeedMark from "@/components/SeedMark";

export default function PageHero({
	eyebrow,
	title,
	children,
}: {
	eyebrow: string;
	title: ReactNode;
	children?: ReactNode;
}) {
	return (
		<section className="relative isolate overflow-hidden bg-navy-950 px-6 pt-12 pb-20 lg:px-8">
			<div className="absolute inset-0 -z-10 text-white/[0.06] mask-[linear-gradient(to_bottom,white,transparent)]">
				<GridPattern x="50%" />
			</div>
			<SeedMark className="absolute -right-16 -bottom-24 -z-10 h-96 text-seed-500/15" />
			<div className="mx-auto max-w-6xl">
				<Eyebrow tone="dark">{eyebrow}</Eyebrow>
				<h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-balance text-white sm:text-6xl">
					{title}
				</h1>
				{children && (
					<div className="mt-6 max-w-2xl text-lg leading-8 text-seed-100/80">
						{children}
					</div>
				)}
			</div>
		</section>
	);
}
