import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	title: "Contact - Seven Seed",
	description:
		"Get in touch with Seven Seed about our work, the group's initiatives or a collaboration.",
	path: "/contact",
});

const ContactPage = () => {
	return (
		<>
			<PageHero eyebrow="Contact" title="Get in touch">
				<p>
					Questions about Seven Seed, our initiatives or a possible
					collaboration? Write to us and we&apos;ll reply within one business
					day.
				</p>
			</PageHero>
			<div className="mx-auto w-full max-w-6xl px-6 py-20 lg:px-8">
				<div className="max-w-2xl">
					<ContactForm />
				</div>
			</div>
		</>
	);
};

export default ContactPage;
