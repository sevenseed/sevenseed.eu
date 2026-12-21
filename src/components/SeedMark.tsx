/** The seed arc from the Seven Seed logo, used as a large decorative watermark. */
export default function SeedMark({ className }: { className?: string }) {
	return (
		<svg
			viewBox="36 4 40 72"
			aria-hidden="true"
			className={className}
			fill="currentColor"
		>
			<path d="M47.92 74.99a47.98 47.98 0 0 1-8.2-14.66A49.1 49.1 0 0 1 37 43.73C37 27.3 44.65 12.9 56.07 5c11.45 7.91 19.1 22.3 19.1 38.74 0 .68-.03 1.36-.05 2.03-.34-14.28-6.84-26.71-16.45-33.64-9.86 7.1-16.48 20.02-16.48 34.8a44.73 44.73 0 0 0 2.35 14.83c1.6 4.78 4 9.26 7.1 13.24h-3.7z" />
		</svg>
	);
}
