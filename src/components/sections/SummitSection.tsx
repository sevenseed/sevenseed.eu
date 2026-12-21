import Image from "next/image";

import { Button } from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";

const SUMMIT_URL = "https://aidefencesummit.eu";

const facts = [
	{ label: "Next edition", value: "1 March 2027" },
	{ label: "Venue", value: "SQUARE Brussels" },
	{ label: "Expected attendees", value: "1,000" },
];

const photos = [
	{
		src: "/images/summit/summit-2026-gallery-148.webp",
		alt: "Panel on stage with a remote speaker on the main screen",
		className: "col-span-2 row-span-2",
	},
	{
		src: "/images/summit/summit-2026-gallery-130.webp",
		alt: "Fireside conversation on stage at the 2026 summit",
		className: "row-span-2",
	},
	{
		src: "/images/summit/summit-2026-gallery-10.webp",
		alt: "Attendees in front of the 2026 summit photo wall",
		className: "",
	},
	{
		src: "/images/summit/summit-2026-gallery-75.webp",
		alt: "Delegates arriving outdoors for the 2026 summit",
		className: "",
	},
];

export default function SummitSection() {
	return (
		<section className="bg-navy-950 px-6 py-24 lg:px-8 lg:py-32">
			<div className="mx-auto max-w-6xl">
				<div className="grid gap-12 lg:grid-cols-12 lg:items-end">
					<div className="lg:col-span-7">
						<Eyebrow tone="dark">Flagship project</Eyebrow>
						<Image
							src="/images/logo/aidefencesummit-white.svg"
							alt="AI in Defence Summit"
							width={1928}
							height={465}
							className="mt-6 h-14 w-auto sm:h-16"
							unoptimized
						/>
						<p className="mt-8 max-w-xl text-lg leading-8 text-seed-100/80">
							A one-day summit in Brussels for the people who build, buy,
							fund and regulate Europe&apos;s defence AI. The first
							edition, in February 2026, was opened by Belgian Minister of
							Defence Theo Francken, with a keynote from European
							Commissioner for Defence and Space Andrius Kubilius.
						</p>
					</div>
					<div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
						<Button href={`${SUMMIT_URL}/register`}>
							Register for 2027
						</Button>
						<Button href={`${SUMMIT_URL}/2026/gallery`} variant="ghost">
							2026 gallery
						</Button>
					</div>
				</div>

				<div className="mt-14 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] md:grid-cols-4">
					{photos.map((photo) => (
						<div
							key={photo.src}
							className={`relative overflow-hidden rounded-sm bg-navy-800 ${photo.className}`}
						>
							<Image
								src={photo.src}
								alt={photo.alt}
								fill
								sizes="(min-width: 768px) 50vw, 100vw"
								className="object-cover"
							/>
						</div>
					))}
				</div>

				<dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
					{facts.map((fact) => (
						<div
							key={fact.label}
							className="rounded-sm bg-navy-900 px-6 py-5"
						>
							<dt className="text-sm text-seed-300">{fact.label}</dt>
							<dd className="mt-1 font-display text-2xl font-bold text-white">
								{fact.value}
							</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
