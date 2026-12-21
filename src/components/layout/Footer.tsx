import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/Button";
import SeedMark from "@/components/SeedMark";
import logo from "@/images/logo-white.svg";
import GithubIcon from "../icons/GithubIcon";
import LinkedInIcon from "../icons/LinkedInIcon";

// The page is statically rendered, so the year is fixed at build time either way.
const copyrightYear = new Date().getUTCFullYear();

const linkClass = "text-sm text-seed-100/70 transition-colors hover:text-white";
const headingClass =
	"mb-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.2em] text-seed-300";

export default function Footer() {
	return (
		<footer className="relative isolate overflow-hidden bg-navy-950 px-6 lg:px-8">
			<SeedMark className="absolute -bottom-32 -left-20 -z-10 h-[28rem] text-seed-500/10" />
			<div className="mx-auto max-w-6xl">
				<div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-16 md:flex-row md:items-center">
					<h2 className="max-w-xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
						Building something Europe should not have to import?
					</h2>
					<Button href="/contact">Talk to us</Button>
				</div>

				<div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-4">
					<div className="col-span-2 md:col-span-1">
						<Link href="/">
							<span className="sr-only">Seven Seed</span>
							<Image className="mb-4 w-32" src={logo} alt="" />
						</Link>
						<p className="mt-2 max-w-xs text-sm text-seed-100/60">
							A Brussels think tank for a more autonomous Europe.
						</p>
					</div>

					<div>
						<h3 className={headingClass}>Pages</h3>
						<nav
							className="flex flex-col gap-y-2"
							aria-label="Footer navigation"
						>
							<Link href="/about" className={linkClass}>
								About
							</Link>
							<Link href="/contact" className={linkClass}>
								Contact
							</Link>
							<a href="mailto:press@sevenseed.eu" className={linkClass}>
								Press
							</a>
							<Link href="/privacy" className={linkClass}>
								Privacy
							</Link>
						</nav>
					</div>

					<div>
						<h3 className={headingClass}>Partners</h3>
						<nav className="flex flex-col gap-y-2" aria-label="Partners">
							<a
								href="https://eu-inc.org"
								className={linkClass}
								target="_blank"
								rel="noopener noreferrer"
							>
								EU-Inc
							</a>
							<a
								href="https://beci.be"
								className={linkClass}
								target="_blank"
								rel="noopener noreferrer"
							>
								BECI
							</a>
						</nav>
					</div>

					<div>
						<h3 className={headingClass}>Connect</h3>
						<div className="flex gap-x-4">
							<a
								href="https://www.linkedin.com/company/seven-seed"
								className="text-seed-100/60 hover:text-white"
								target="_blank"
								rel="noopener noreferrer"
							>
								<span className="sr-only">LinkedIn</span>
								<LinkedInIcon />
							</a>
							<a
								href="https://github.com/sevenseed"
								className="text-seed-100/60 hover:text-white"
								target="_blank"
								rel="noopener noreferrer"
							>
								<span className="sr-only">GitHub</span>
								<GithubIcon />
							</a>
						</div>
					</div>
				</div>

				<div className="flex flex-col justify-between gap-2 border-t border-white/10 py-8 font-mono text-[0.7rem] uppercase tracking-[0.15em] text-seed-100/40 sm:flex-row">
					<p>&copy; {copyrightYear} Seven Seed SRL</p>
					<p>Brussels · Europe</p>
				</div>
			</div>
		</footer>
	);
}
