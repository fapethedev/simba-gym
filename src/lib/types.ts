import { ReactNode } from "react";

interface TOCItemType {
	title: ReactNode; // The text to display
	url: string; // The anchor URL (e.g., "#section-id")
	depth: number; // Heading depth (2 = h2, 3 = h3, etc.)
}
