"use client";

import {
	formEndpoint,
	HoneypotInput,
	useFormSubmit,
} from "@ingram-tech/nk-forms/react";
import { useState, type ChangeEvent, type FormEvent } from "react";

type FormState = {
	fullName: string;
	email: string;
	organisation: string;
	message: string;
};

const initialFormState: FormState = {
	fullName: "",
	email: "",
	organisation: "",
	message: "",
};

const inputClassName =
	"rounded-sm border border-slate-300 px-4 py-3 text-base text-slate-900 shadow-sm transition-colors focus:border-seed-500 focus:outline-none focus:ring-2 focus:ring-seed-100 disabled:bg-slate-100";

export default function ContactForm() {
	const [form, setForm] = useState<FormState>(initialFormState);
	const { honeypotRef, submit, status, error } = useFormSubmit(
		formEndpoint("contact"),
	);

	const handleChange =
		(field: keyof FormState) =>
		(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
			setForm((previous) => ({
				...previous,
				[field]: event.target.value,
			}));
		};

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (status === "submitting") {
			return;
		}

		await submit(form);
	};

	if (status === "success") {
		return (
			<div className="rounded-sm border border-seed-100 bg-seed-50 p-8 text-center">
				<h4 className="font-display text-2xl font-bold text-navy-900">
					Message received!
				</h4>
				<p className="mt-3 text-base text-slate-600">
					We&apos;ll get back to you within 1 business day.
				</p>
			</div>
		);
	}

	return (
		<form className="space-y-6" onSubmit={handleSubmit} noValidate>
			<HoneypotInput inputRef={honeypotRef} />

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<label
					className="flex flex-col gap-2 text-sm text-slate-700"
					htmlFor="contact-full-name"
				>
					<span className="font-semibold">Full name</span>
					<input
						required
						id="contact-full-name"
						type="text"
						autoComplete="name"
						value={form.fullName}
						onChange={handleChange("fullName")}
						className={inputClassName}
						disabled={status === "submitting"}
					/>
				</label>

				<label
					className="flex flex-col gap-2 text-sm text-slate-700"
					htmlFor="contact-email"
				>
					<span className="font-semibold">Email</span>
					<input
						required
						id="contact-email"
						type="email"
						autoComplete="email"
						value={form.email}
						onChange={handleChange("email")}
						className={inputClassName}
						disabled={status === "submitting"}
					/>
				</label>
			</div>

			<label
				className="flex flex-col gap-2 text-sm text-slate-700"
				htmlFor="contact-organisation"
			>
				<span className="font-semibold">Organisation</span>
				<input
					id="contact-organisation"
					type="text"
					autoComplete="organization"
					value={form.organisation}
					onChange={handleChange("organisation")}
					className={inputClassName}
					disabled={status === "submitting"}
				/>
			</label>

			<label
				className="flex flex-col gap-2 text-sm text-slate-700"
				htmlFor="contact-message"
			>
				<span className="font-semibold">Message</span>
				<textarea
					required
					id="contact-message"
					rows={4}
					placeholder="How can we help?"
					value={form.message}
					onChange={handleChange("message")}
					className={inputClassName}
					disabled={status === "submitting"}
				/>
			</label>

			{error && <p className="text-sm font-medium text-red-600">{error}</p>}

			<button
				type="submit"
				className="inline-flex items-center justify-center gap-2 rounded-sm bg-seed-500 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-seed-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-seed-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-80"
				disabled={status === "submitting"}
			>
				{status === "submitting" ? "Sending…" : "Send message"}
			</button>
		</form>
	);
}
