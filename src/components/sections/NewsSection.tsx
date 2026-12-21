import Image from "next/image";

import Eyebrow from "@/components/Eyebrow";

const BLOG_URL = "https://aidefencesummit.eu/blog";

const articles = [
	{
		title: "The Procurement Gap: Why European Defence AI Stalls Between Invention and Deployment",
		date: "2026-06-19",
		slug: "the-procurement-gap-european-defence-ai",
		image: "/images/news/procurement-gap.webp",
	},
	{
		title: "What Sovereign AI Actually Means: The Hardware Question Europe Cannot Defer",
		date: "2026-06-18",
		slug: "what-sovereign-ai-actually-means",
		image: "/images/news/sovereign-ai-hardware.webp",
	},
	{
		title: "Europe Is Spending EUR 800 Billion on Defence. Where Does AI Fit?",
		date: "2026-06-14",
		slug: "europe-defence-spending-800b-where-going",
		image: "/images/news/defence-spending.webp",
	},
];

const formatDate = (iso: string) =>
	new Date(iso).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});

export default function NewsSection() {
	return (
		<section className="bg-white px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto max-w-6xl">
				<div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
					<div>
						<Eyebrow>Reading</Eyebrow>
						<h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
							From the summit blog
						</h2>
					</div>
					<a
						href={BLOG_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="text-sm font-semibold text-seed-500 hover:text-seed-700"
					>
						All articles &rarr;
					</a>
				</div>
				<div className="mt-12 grid gap-8 md:grid-cols-3">
					{articles.map((article) => (
						<a
							key={article.slug}
							href={`${BLOG_URL}/${article.slug}`}
							target="_blank"
							rel="noopener noreferrer"
							className="group flex flex-col"
						>
							<div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-seed-50">
								<Image
									src={article.image}
									alt=""
									fill
									sizes="(min-width: 768px) 33vw, 100vw"
									className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
								/>
							</div>
							<time
								dateTime={article.date}
								className="mt-5 text-sm text-slate-500"
							>
								{formatDate(article.date)}
							</time>
							<h3 className="mt-2 font-display text-xl leading-snug font-bold text-navy-900 group-hover:text-seed-600">
								{article.title}
							</h3>
						</a>
					))}
				</div>
			</div>
		</section>
	);
}
