import Eyebrow from "@/components/Eyebrow";
import { GridPattern } from "@/components/GridPattern";

const activities = [
	{
		name: "Convene",
		body: "Events that put founders, investors, officials and armed forces in the same room.",
		via: [
			{ name: "Seven Events", href: "https://sevenevents.brussels" },
			{ name: "AI in Defence Summit", href: "https://aidefencesummit.eu" },
		],
	},
	{
		name: "Invest",
		body: "Dual-use capital for startups working where commercial technology meets defence.",
		via: [{ name: "Seven Capital", href: "https://sevencapital.vc" }],
	},
	{
		name: "Accelerate",
		body: "Hands-on support for early-stage companies: mentorship, resources and a network.",
		via: [{ name: "Seven Camp", href: "https://seven.camp" }],
	},
	{
		name: "Connect",
		body: "From Brussels, we help founders understand and reach the institutions shaping European tech and defence policy.",
		via: [{ name: "Seven Seed", href: "/contact" }],
	},
];

export default function WhatWeDoSection() {
	return (
		<section
			id="what-we-do"
			className="relative isolate scroll-mt-8 overflow-hidden bg-navy-900 px-6 py-24 lg:px-8 lg:py-32"
		>
			<div className="absolute inset-0 -z-10 text-white/[0.05] mask-[radial-gradient(ellipse_at_top,white,transparent_70%)]">
				<GridPattern x="50%" />
			</div>
			<div className="mx-auto max-w-6xl">
				<Eyebrow tone="dark">What we do</Eyebrow>
				<h2 className="mt-6 max-w-2xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
					One group, four ways in.
				</h2>
				<p className="mt-6 max-w-2xl text-lg leading-8 text-seed-100/75">
					Ideas need rooms, money and people to become companies. Each part of
					the group covers one of them, and they work best together.
				</p>
				<ol className="mt-16 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
					{activities.map((activity, index) => (
						<li
							key={activity.name}
							className="flex flex-col border-b border-white/10 py-8 sm:px-6 sm:odd:pl-0 lg:border-b-0 lg:border-l lg:px-6 lg:odd:pl-6 lg:first:border-l-0 lg:first:pl-0"
						>
							<span className="font-mono text-xs tracking-[0.2em] text-seed-300">
								{String(index + 1).padStart(2, "0")}
							</span>
							<h3 className="mt-4 font-display text-2xl font-bold text-white">
								{activity.name}
							</h3>
							<p className="mt-3 flex-1 text-sm leading-6 text-seed-100/70">
								{activity.body}
							</p>
							<ul className="mt-6 space-y-1">
								{activity.via.map((item) => (
									<li key={item.name}>
										<a
											href={item.href}
											{...(item.href.startsWith("http")
												? {
														target: "_blank",
														rel: "noopener noreferrer",
													}
												: {})}
											className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-seed-200 transition-colors hover:text-white"
										>
											{item.name} &rarr;
										</a>
									</li>
								))}
							</ul>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
