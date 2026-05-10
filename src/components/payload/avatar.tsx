import React from "react";
import Image from "next/image";
import type { DefaultServerCellComponentProps } from "payload";

const Avatar = async ({
	cellData,
	payload,
}: DefaultServerCellComponentProps) => {
	const media = await payload.findByID({
		collection: "media",
		id: cellData,
	});

	return (
		<div
			style={{
				position: "relative",
				width: "80px",
				height: "80px",
			}}
		>
			<Image
				src={media.url!}
				alt={media.alt || ""}
				height={media.height || 80}
				width={media.width || 80}
				style={{
					objectFit: "contain",
				}}
				fill
			/>
		</div>
	);
};
export default Avatar;
