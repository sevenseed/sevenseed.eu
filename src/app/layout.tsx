import clsx from "clsx";
import { Inter } from "next/font/google";
import { PropsWithChildren } from "react";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";
import "@/styles/tailwind.css";

const inter = Inter({
	subsets: ["latin"],
	display: "swap",
	variable: "--font-inter",
});

export const metadata = pageMetadata.root({
	title: SITE_TITLE,
	description: SITE_DESCRIPTION,
});

const RootLayout = ({ children }: PropsWithChildren) => {
	return (
		<html
			lang="en"
			className={clsx(
				"h-full scroll-smooth bg-navy-950 antialiased",
				inter.variable,
			)}
		>
			<head>
				<link rel="preconnect" href="https://api.fontshare.com" />
				<link
					rel="stylesheet"
					href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700,800&display=swap"
				/>
			</head>
			<body className="flex min-h-full flex-col bg-white font-sans text-slate-700">
				<Header />
				<main className="flex flex-auto flex-col">{children}</main>
				<Footer />
			</body>
		</html>
	);
};

export default RootLayout;
