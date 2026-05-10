import { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		absolute: "404 - Page Introuvable",
	},
	openGraph: {
		title: "404 - Page Introuvable",
		description: "Page Introuvable",
		images: [
			{
				url: "/images/not-found.png",
				href: "/images/not-found.png",
				alt: "Image de not-found",
			},
		],
	},
	twitter: {
		images: [
			{
				url: "/images/not-found.png",
				alt: "Image de not-found",
			},
		],
	},
};

export default function NotFound() {
	return (
		<div className="min-h-screen">
			<div className="flex flex-col items-center justify-center">
				NOuiojin
			</div>
		</div>
	);
}
