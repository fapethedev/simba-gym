import { Doppio_One, Erica_One, Kode_Mono } from "next/font/google";

const ericaOneHeading = Erica_One({
	style: ["normal"],
	subsets: ["latin"],
	weight: ["400"],
	variable: "--font-heading",
	preload: false,
});

const doppioOne = Doppio_One({
	style: ["normal"],
	subsets: ["latin"],
	weight: ["400"],
	variable: "--font-sans",
	preload: false,
});

const kodeMono = Kode_Mono({
	style: ["normal"],
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-mono",
	preload: false,
});

export { ericaOneHeading, doppioOne, kodeMono };
