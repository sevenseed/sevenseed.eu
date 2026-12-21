import { Button } from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import { GridPattern } from "@/components/GridPattern";
import SeedMark from "@/components/SeedMark";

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
			<SeedMark className="absolute top-4 -right-24 -z-10 h-[30rem] text-seed-500/20 sm:right-0 lg:right-12" />

			<div className="mx-auto max-w-6xl px-6 pt-14 pb-40 lg:px-8 lg:pt-20">
				<Eyebrow tone="dark">Brussels think tank, since 2023</Eyebrow>
				<h1 className="mt-5 max-w-4xl font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
					For a more <span className="text-seed-300">autonomous</span> Europe.
				</h1>
				<p className="mt-6 max-w-2xl text-lg leading-8 text-seed-100/80">
					Seven Seed works on the technologies Europe must build, own and
					control, starting with{" "}
					<strong className="text-white">artificial intelligence</strong> and{" "}
					<strong className="text-white">defence</strong>, and on the startups
					and capital that turn them into real capability.
				</p>
				<div className="mt-8 flex flex-wrap items-center gap-4">
					<Button href="/#what-we-do">What we do</Button>
					<Button href="/contact" variant="ghost">
						Get in touch
					</Button>
				</div>
			</div>
		</section>
	);
}
