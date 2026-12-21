import { CpuChipIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

import Eyebrow from "@/components/Eyebrow";

const areas = [
	{
		name: "Artificial Intelligence",
		icon: CpuChipIcon,
		body: "European models, infrastructure and applications, and the conditions to build them: compute, data, talent and workable regulation. AI that Europe can inspect, run and rely on.",
		topics: ["Models & compute", "Applied AI", "Regulation"],
	},
	{
		name: "Defence & dual-use",
		icon: ShieldCheckIcon,
		body: "The companies bringing new capability to European defence and security, from autonomy and sensing to cyber and resilience, and the bridge between commercial technology and defence buyers.",
		topics: ["Autonomy", "Sensing & cyber", "Procurement"],
	},
];

export default function FocusAreasSection() {
	return (
		<section className="bg-seed-50 px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto max-w-6xl">
				<Eyebrow>Where we focus</Eyebrow>
				<h2 className="mt-6 max-w-2xl font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
					Two fields where autonomy is decided.
				</h2>
				<div className="mt-14 grid gap-6 md:grid-cols-2">
					{areas.map((area) => (
						<article
							key={area.name}
							className="relative flex flex-col overflow-hidden rounded-sm border border-seed-100 bg-white p-8 lg:p-10"
						>
							<div
								aria-hidden="true"
								className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-seed-500 to-seed-300"
							/>
							<area.icon
								className="h-8 w-8 text-seed-500"
								aria-hidden="true"
							/>
							<h3 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-navy-900">
								{area.name}
							</h3>
							<p className="mt-4 flex-1 leading-7 text-slate-600">
								{area.body}
							</p>
							<ul className="mt-8 flex flex-wrap gap-2">
								{area.topics.map((topic) => (
									<li
										key={topic}
										className="rounded-sm bg-seed-50 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-seed-600"
									>
										{topic}
									</li>
								))}
							</ul>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
