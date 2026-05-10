import { GlobalConfig } from "payload";

import { admins } from "@/backoffice/access/admins";
import { adminsOrPublished } from "@/backoffice/access/adminsOrPublished";
import { revalidateNavigationChange } from "@/backoffice/globals/hooks/revalidateGlobals";

export const Header: GlobalConfig = {
	slug: "header",
	access: {
		update: admins,
		read: adminsOrPublished,
		readVersions: admins,
	},
	admin: {
		description: {
			fr: "Les liens de la bar de navigation du site",
			en: "The links in the site's navigation bar",
		},
	},
	label: {
		fr: "En-Tête",
		en: "Header",
	},
	fields: [
		{
			name: "items",
			type: "array",
			admin: {
				initCollapsed: false,
				isSortable: true,
			},
			fields: [
				{
					name: "title",
					type: "text",
					label: {
						fr: "Titre",
						en: "Title",
					},
					required: true,
					unique: true,
					index: true,
					localized: true,
				},
				{
					name: "href",
					type: "text",
					required: true,
				},
			],
			minRows: 1,
			required: true,
			label: {
				fr: "Liens",
				en: "Links",
			},
		},
		{
			name: "actionPrimary",
			type: "group",
			fields: [
				{
					name: "title",
					type: "text",
					label: {
						fr: "Titre",
						en: "Title",
					},
					required: true,
					localized: true,
				},
				{
					name: "href",
					type: "text",
					required: true,
				},
			],
			required: true,
			label: {
				fr: "Action Principale",
				en: "Call To Action",
			},
		},
		{
			name: "actionSecondary",
			type: "group",
			fields: [
				{
					name: "title",
					type: "text",
					label: {
						fr: "Titre",
						en: "Title",
					},
					required: true,
				},
				{
					name: "href",
					type: "text",
					required: true,
				},
			],
			required: true,
			label: {
				fr: "Action Secondaire",
				en: "Discovery",
			},
		},
	],
	hooks: {
		afterChange: [revalidateNavigationChange],
	},
	versions: {
		drafts: {
			localizeStatus: true,
			schedulePublish: true,
		},
	},
};
