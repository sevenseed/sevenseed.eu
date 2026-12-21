"use client";
import logo from "@/images/logo-white.svg";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../Button";

const navigation = [
	{ name: "Why it matters", href: "/#why" },
	{ name: "What we do", href: "/#what-we-do" },
	{ name: "About", href: "/about" },
];

const Header = () => {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	return (
		<header className="relative z-20 border-b border-white/10 bg-navy-950">
			<nav
				className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 lg:px-8"
				aria-label="Global"
			>
				<Link href="/" className="-m-1.5 p-1.5">
					<span className="sr-only">Seven Seed</span>
					<Image className="h-9 w-auto" src={logo} alt="" priority />
				</Link>
				<div className="flex lg:hidden">
					<button
						type="button"
						className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
						onClick={() => setMobileMenuOpen(true)}
					>
						<span className="sr-only">Open main menu</span>
						<Bars3Icon className="h-6 w-6" aria-hidden="true" />
					</button>
				</div>
				<div className="hidden items-center lg:flex lg:gap-x-10">
					{navigation.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className="font-mono text-xs font-medium uppercase tracking-[0.15em] text-white/70 transition-colors hover:text-white"
						>
							{item.name}
						</Link>
					))}
					<Button href="/contact">Get in touch</Button>
				</div>
			</nav>
			<Dialog
				as="div"
				className="lg:hidden"
				open={mobileMenuOpen}
				onClose={setMobileMenuOpen}
			>
				<div className="fixed inset-0 z-30 bg-navy-950/60" />
				<DialogPanel className="fixed inset-y-0 right-0 z-30 w-full space-y-8 overflow-y-auto bg-navy-950 px-6 py-5 sm:max-w-sm sm:ring-1 sm:ring-white/10">
					<div className="flex items-center justify-between">
						<Link
							href="/"
							className="-m-1.5 p-1.5"
							onClick={() => setMobileMenuOpen(false)}
						>
							<span className="sr-only">Seven Seed</span>
							<Image className="h-9 w-auto" src={logo} alt="" />
						</Link>
						<button
							type="button"
							className="-m-2.5 rounded-md p-2.5 text-white"
							onClick={() => setMobileMenuOpen(false)}
						>
							<span className="sr-only">Close menu</span>
							<XMarkIcon className="h-6 w-6" aria-hidden="true" />
						</button>
					</div>
					<div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
						{[
							...navigation,
							{ name: "Get in touch", href: "/contact" },
						].map((item) => (
							<Link
								key={item.name}
								href={item.href}
								onClick={() => setMobileMenuOpen(false)}
								className="py-4 font-mono text-sm uppercase tracking-[0.15em] text-white/80 hover:text-white"
							>
								{item.name}
							</Link>
						))}
					</div>
				</DialogPanel>
			</Dialog>
		</header>
	);
};

export default Header;
