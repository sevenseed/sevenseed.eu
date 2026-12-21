import { Button } from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import { GridPattern } from "@/components/GridPattern";
import SeedMark from "@/components/SeedMark";

const facts = [
	{ label: "Based in", value: "Brussels, BE" },
	{ label: "Focus", value: "AI & Defence" },
	{ label: "Group", value: "Capital · Camp · Events" },
];

export default function HeroSection() {
	return (
		<section className="relative isolate overflow-hidden bg-navy-950">
			<div className="absolute inset-0 -z-10 text-white/[0.06] mask-[linear-gradient(to_bottom,white_40%,transparent)]">
				<GridPattern x="50%" />
			</div>
			<div
				aria-hidden="true"
				className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-navy-800/70 to-transparent"
			/>
			<SeedMark className="absolute top-8 -right-24 -z-10 h-[34rem] text-seed-500/20 sm:right-0 lg:right-12" />

			<div className="mx-auto max-w-6xl px-6 pt-20 pb-24 lg:px-8 lg:pt-28">
				<Eyebrow tone="dark">Brussels think tank · Since 2023</Eyebrow>
				<h1 className="mt-8 max-w-4xl font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl">
					For a more <span className="text-seed-300">autonomous</span> Europe.
				</h1>
				<p className="mt-8 max-w-2xl text-lg leading-8 text-seed-100/80">
					Seven Seed works on the technologies Europe must build, own and
					control, starting with{" "}
					<strong className="text-white">artificial intelligence</strong> and{" "}
					<strong className="text-white">defence</strong>, and on the startups
					and capital that turn them into real capability.
				</p>
				<div className="mt-10 flex flex-wrap items-center gap-4">
					<Button href="/#what-we-do">What we do</Button>
					<Button href="/contact" variant="ghost">
						Get in touch
					</Button>
				</div>
			</div>

			<div className="border-t border-white/10">
				<dl className="mx-auto grid max-w-6xl grid-cols-1 divide-white/10 px-6 sm:grid-cols-3 sm:divide-x lg:px-8">
					{facts.map((fact) => (
						<div
							key={fact.label}
							className="py-4 sm:px-6 sm:py-6 sm:first:pl-0"
						>
							<dt className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-seed-300">
								{fact.label}
							</dt>
							<dd className="mt-2 font-display text-xl font-bold text-white">
								{fact.value}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
