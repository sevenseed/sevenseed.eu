import Link from "next/link";

import Container from "@/components/Container";
import { GridPattern } from "@/components/GridPattern";

export default function NotFound() {
	return (
		<div className="relative flex flex-auto items-center">
			<div className="absolute inset-0 -z-10 text-seed-500/10 mask-[linear-gradient(transparent,white,transparent)]">
				<GridPattern x="50%" y="50%" patternTransform="translate(0 60)" />
			</div>
			<Container className="flex flex-col items-center py-16 text-center sm:py-20 lg:py-32">
				<p className="font-mono text-xs uppercase tracking-[0.2em] text-seed-500">
					Error 404
				</p>
				<h1 className="mt-6 font-display text-5xl font-extrabold tracking-tight text-navy-900 sm:text-6xl">
					Page not found
				</h1>
				<p className="mt-4 text-lg tracking-tight text-slate-700">
					Sorry, we couldn&apos;t find the page you&apos;re looking for.
				</p>
				<Link
					href="/"
					className="mt-6 text-base font-medium text-seed-600 hover:text-seed-700"
				>
					Go back home <span aria-hidden="true">&rarr;</span>
				</Link>
			</Container>
		</div>
	);
}
