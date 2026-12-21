import Link from "next/link";

import EmailLink from "@/components/EmailLink";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "About - Seven Seed",
	description:
		"Seven Seed is a Brussels think tank working for a more autonomous Europe, with a focus on artificial intelligence, defence and the startups building them.",
	path: "/about",
});

const pillars = [
	{
		name: "Seven Capital",
		href: "https://sevencapital.vc",
		body: "a dual-use investment fund backing startups that serve both commercial and defence markets.",
	},
	{
		name: "Seven Camp",
		href: "https://seven.camp",
		body: "a startup accelerator helping early-stage companies scale through mentorship, resources and network access.",
	},
	{
		name: "Seven Events",
		href: "https://sevenevents.brussels",
		body: "an events producer bringing founders, investors and policymakers together, including the AI in Defence Summit.",
	},
];

const AboutPage = () => (
	<>
		<PageHero eyebrow="About" title="A think tank that builds.">
			<p>
				Seven Seed is based in Brussels and works for a more autonomous Europe:
				one that can develop, own and control the technologies its prosperity
				and security depend on.
			</p>
		</PageHero>
		<div className="mx-auto w-full max-w-6xl px-6 py-20 lg:px-8">
			<div className="prose prose-slate prose-headings:font-display prose-headings:text-navy-900 prose-a:text-seed-600">
				<h2>Why we exist</h2>
				<p>
					Europe has the talent, the research and the industrial base to lead
					in the technologies that will shape the coming decades. Too often,
					it ends up buying them instead. Strategic autonomy is a political
					goal in Brussels; we think it is also an entrepreneurial one.
				</p>
				<p>
					Founded in 2023, Seven Seed works at the intersection of
					entrepreneurship, technology and policy. We focus on{" "}
					<strong>artificial intelligence</strong> and{" "}
					<strong>defence</strong>, two fields where dependence is most costly
					and where young companies can change the picture fastest. From
					Brussels, close to where European decisions are made, we connect
					startups with investors, institutions and industry.
				</p>

				<h2>The group</h2>
				<p>Seven Seed is the group behind three complementary companies:</p>
				<ul>
					{pillars.map((pillar) => (
						<li key={pillar.name}>
							<Link
								href={pillar.href}
								target="_blank"
								rel="noopener noreferrer"
								className="font-semibold"
							>
								{pillar.name}
							</Link>
							, {pillar.body}
						</li>
					))}
				</ul>

				<h2>Press</h2>
				<p>
					For press inquiries, please email{" "}
					<EmailLink email="press@sevenseed.eu" />.
				</p>
			</div>
		</div>
	</>
);

export default AboutPage;
