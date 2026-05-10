"use client";

import { useEffect } from "react";
import NextError from "next/error";

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<html lang="fr">
			<body>
				<NextError statusCode={0} />
			</body>
		</html>
	);
}
