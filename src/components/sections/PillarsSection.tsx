import Image from "next/image";

import Eyebrow from "@/components/Eyebrow";

const pillars = [
	{
		name: "Seven Capital",
		description:
			"Dual-use venture fund backing European startups across commercial and defence markets.",
		href: "https://sevencapital.vc",
		logo: "/images/logo/sevencapital.svg",
		svg: true,
	},
	{
		name: "Seven Camp",
		description:
			"Accelerator for early-stage founders building the companies Europe will depend on.",
		href: "https://seven.camp",
		logo: "/images/logo/sevencamp.svg",
		svg: true,
	},
	{
		name: "Seven Events",
		description:
			"Brussels events producer behind gatherings for founders, investors and policymakers.",
		href: "https://sevenevents.brussels",
		logo: "/images/logo/sevenevents.png",
		svg: false,
	},
];

const projects = [
	{
		name: "BelDoc",
		href: "https://beldoc.be",
		logo: "/images/logo/beldoc.svg",
		svg: true,
		showName: false,
	},
	{
		name: "AI in Defence Summit",
		href: "https://aidefencesummit.eu",
		logo: "/images/logo/aidefencesummit.svg",
		svg: true,
		// The mark is an icon without a wordmark, so the name is spelled out.
		showName: true,
	},
];

export default function PillarsSection() {
	return (
		<section className="bg-white px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto max-w-6xl">
				<div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
					<div>
						<Eyebrow>The group</Eyebrow>
						<h2 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
							The Seven Seed family.
						</h2>
					</div>
					<p className="max-w-md leading-7 text-slate-600">
						Three companies and a growing set of projects, run from Brussels
						with one goal in common.
					</p>
				</div>
				<div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-seed-100 bg-seed-100 md:grid-cols-3">
					{pillars.map((pillar) => (
						<a
							key={pillar.name}
							href={pillar.href}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex flex-col bg-white p-8 transition-colors duration-200 hover:bg-seed-50"
						>
							<div className="flex h-10 items-center">
								<Image
									src={pillar.logo}
									alt={pillar.name}
									width={160}
									height={40}
									className="h-8 w-auto"
									unoptimized={pillar.svg}
								/>
							</div>
							<p className="mt-6 flex-1 text-sm leading-6 text-slate-600">
								{pillar.description}
							</p>
							<span className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-seed-500 group-hover:text-seed-700">
								{new URL(pillar.href).hostname} &rarr;
							</span>
						</a>
					))}
				</div>

				<div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
					<span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-slate-400">
						Projects
					</span>
					{projects.map((item) => (
						<a
							key={item.name}
							href={item.href}
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-2 opacity-70 transition-opacity duration-200 hover:opacity-100"
						>
							<Image
								src={item.logo}
								alt={item.showName ? "" : item.name}
								width={100}
								height={28}
								className={
									item.showName ? "-my-2 h-11 w-auto" : "h-7 w-auto"
								}
								unoptimized={item.svg}
							/>
							{item.showName && (
								<span className="font-display text-sm font-bold text-navy-900">
									{item.name}
								</span>
							)}
						</a>
					))}
				</div>
			</div>
		</section>
	);
}
