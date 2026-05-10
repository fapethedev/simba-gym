"use client";

import Head from "next/head";
import { useEffect } from "react";

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error(error.message);
	}, [error]);

	return (
		<>
			<Head>
				<title>Oups ! Erreur</title>
				<meta
					name="description"
					content="Une erreur est survenue sur cette page."
				/>
				<meta property="og:title" content="Erreur - Mon Site" />
				<meta
					property="og:description"
					content="Une erreur s'est produite. Veuillez réessayer."
				/>
			</Head>

			<div className="px-6 lg:px-10 2xl:px-12"></div>
		</>
	);
}
