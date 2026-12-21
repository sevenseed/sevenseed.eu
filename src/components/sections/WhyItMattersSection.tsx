import Eyebrow from "@/components/Eyebrow";

const points = [
	{
		title: "Dependence is a risk",
		body: "Compute, foundation models, cloud and critical components are largely designed and controlled outside Europe. Every dependency is a lever someone else holds.",
	},
	{
		title: "Defence needs new suppliers",
		body: "Modern defence runs on software, sensors and autonomy. Europe needs a broader base of companies able to deliver them, alongside the established primes.",
	},
	{
		title: "Startups move first",
		body: "New capabilities appear in young companies long before they reach a procurement list. Those companies need buyers, capital and a way into the system.",
	},
	{
		title: "Brussels is where it connects",
		body: "Regulation, funding programmes and defence cooperation are shaped here. Founders gain a lot from being in the room early.",
	},
];

export default function WhyItMattersSection() {
	return (
		<section id="why" className="scroll-mt-8 bg-white px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-12">
				<div className="lg:col-span-5">
					<Eyebrow>Why it matters</Eyebrow>
					<h2 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
						Autonomy is built, not declared.
					</h2>
					<p className="mt-6 text-lg leading-8 text-slate-600">
						Europe relies on others for much of the technology its economy
						and security now run on. Policy can set the direction. Capacity
						comes from companies that build here, scale here and stay here.
					</p>
				</div>
				<ol className="grid gap-px overflow-hidden rounded-sm border border-seed-100 bg-seed-100 sm:grid-cols-2 lg:col-span-7">
					{points.map((point, index) => (
						<li key={point.title} className="bg-white p-8">
							<span className="font-mono text-xs font-medium tracking-[0.2em] text-seed-500">
								{String(index + 1).padStart(2, "0")}
							</span>
							<h3 className="mt-4 font-display text-xl font-bold text-navy-900">
								{point.title}
							</h3>
							<p className="mt-3 text-sm leading-6 text-slate-600">
								{point.body}
							</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
