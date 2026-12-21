import { organization, type OrganizationInput, website } from "@ingram-tech/nk-seo";
import { JsonLd } from "@ingram-tech/nk-seo/components";

import FocusAreasSection from "@/components/sections/FocusAreasSection";
import BranchesSection from "@/components/sections/BranchesSection";
import HeroSection from "@/components/sections/HeroSection";
import NewsSection from "@/components/sections/NewsSection";
import SummitSection from "@/components/sections/SummitSection";
import WhatWeDoSection from "@/components/sections/WhatWeDoSection";
import WhyItMattersSection from "@/components/sections/WhyItMattersSection";
import { SITE_URL } from "@/constants";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/copy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: SITE_TITLE,
	description: SITE_DESCRIPTION,
	path: "/",
});

const orgInput: OrganizationInput = {
	name: "Seven Seed",
	url: SITE_URL,
	logo: `${SITE_URL}/images/sevenseed-og.png`,
	description: SITE_DESCRIPTION,
	sameAs: [
		"https://www.linkedin.com/company/seven-seed",
		"https://github.com/sevenseed",
	],
};

export default function Home() {
	return (
		<>
			<JsonLd
				data={[
					organization(orgInput),
					website({
						name: "Seven Seed",
						url: SITE_URL,
						publisher: orgInput,
					}),
				]}
			/>
			<HeroSection />
			<BranchesSection />
			<WhyItMattersSection />
			<WhatWeDoSection />
			<FocusAreasSection />
			<SummitSection />
			<NewsSection />
		</>
	);
}
