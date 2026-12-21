import Image from "next/image";

const branches = [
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
		href: "https://sevenevents.be",
		logo: "/images/logo/sevenevents.png",
		svg: false,
	},
];

const projects = [
	{
		name: "AI in Defence Summit",
		href: "https://aidefencesummit.eu",
		logo: "/images/logo/aidefencesummit.svg",
		className: "h-9",
	},
	{
		name: "BelDoc",
		href: "https://beldoc.be",
		logo: "/images/logo/beldoc.svg",
		className: "h-6",
	},
];

export default function BranchesSection() {
	return (
		<section aria-label="The Seven Seed group" className="bg-white px-6 lg:px-8">
			<div className="relative z-10 mx-auto -mt-28 max-w-6xl">
				<div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-seed-100 bg-seed-100 shadow-xl shadow-navy-950/10 md:grid-cols-3">
					{branches.map((branch) => (
						<a
							key={branch.name}
							href={branch.href}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex flex-col bg-white p-8 transition-colors duration-200 hover:bg-seed-50"
						>
							<div className="flex h-10 items-center">
								<Image
									src={branch.logo}
									alt={branch.name}
									width={160}
									height={40}
									className="h-8 w-auto"
									unoptimized={branch.svg}
								/>
							</div>
							<p className="mt-5 flex-1 text-sm leading-6 text-slate-600">
								{branch.description}
							</p>
							<span className="mt-5 text-sm font-medium text-seed-500 group-hover:text-seed-700">
								{new URL(branch.href).hostname} &rarr;
							</span>
						</a>
					))}
				</div>

				<div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
					<span className="text-sm font-semibold text-slate-400">
						Projects
					</span>
					{projects.map((project) => (
						<a
							key={project.name}
							href={project.href}
							target="_blank"
							rel="noopener noreferrer"
							className="opacity-80 transition-opacity duration-200 hover:opacity-100"
						>
							<Image
								src={project.logo}
								alt={project.name}
								width={160}
								height={40}
								className={`${project.className} w-auto`}
								unoptimized
							/>
						</a>
					))}
				</div>
			</div>
		</section>
	);
}
