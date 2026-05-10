import { GlobalConfig } from "payload";

import { admins } from "@/backoffice/access/admins";
import { adminsOrPublished } from "@/backoffice/access/adminsOrPublished";
import { revalidateFooterChange } from "@/backoffice/globals/hooks/revalidateGlobals";

export const Footer: GlobalConfig = {
	slug: "footer",
	access: {
		update: admins,
		read: adminsOrPublished,
		readVersions: admins,
	},
	admin: {
		description: {
			fr: "Les informations du bas de page",
			en: "Information at the bottom of the page",
		},
	},
	label: {
		fr: "Pied de page",
		en: "Footer",
	},
	fields: [
		{
			name: "slogan",
			label: {
				fr: "Slogan",
				en: "Slogan",
			},
			type: "text",
			localized: true,
			required: true,
		},
		{
			name: "hypertext",
			type: "group",
			fields: [
				{
					name: "main",
					type: "text",
					required: true,
					localized: true,
				},
				{
					name: "secondary",
					type: "text",
					required: true,
					localized: true,
				},
			],
			required: true,
		},
		{
			name: "navigation",
			type: "group",
			fields: [
				{
					name: "label",
					label: {
						fr: "Etiquette",
						en: "Label",
					},
					type: "text",
					localized: true,
					required: true,
				},
				{
					name: "links",
					label: {
						fr: "Liens Rapides",
						en: "Quick Links",
					},
					type: "array",
					fields: [
						{
							name: "label",
							label: {
								fr: "Etiquette",
								en: "Label",
							},
							type: "text",
							localized: true,
							required: true,
						},
						{
							name: "href",
							type: "text",
							required: true,
						},
					],
					minRows: 1,
					required: true,
				},
			],
			required: true,
		},
		{
			name: "question",
			type: "group",
			fields: [
				{
					name: "label",
					label: {
						fr: "Etiquette",
						en: "Label",
					},
					type: "text",
					localized: true,
					required: true,
				},
				{
					name: "qa",
					type: "array",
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
							name: "content",
							type: "group",
							fields: [
								{
									name: "answer",
									label: {
										fr: "Réponse",
										en: "Answer",
									},
									type: "textarea",
									localized: true,
									required: true,
								},
								{
									name: "relatedLabel",
									label: {
										fr: "Etiquette connexe",
										en: "Related label",
									},
									type: "textarea",
									localized: true,
								},
								{
									name: "relatedAnswer",
									label: {
										fr: "Réponse Connexe",
										en: "Related Answer",
									},
									type: "textarea",
									localized: true,
								},
							],
							required: true,
						},
						{
							name: "action",
							type: "group",
							fields: [
								{
									name: "label",
									label: {
										fr: "Etiquette",
										en: "Label",
									},
									type: "text",
									localized: true,
									required: true,
								},
								{
									name: "href",
									type: "text",
									required: true,
								},
							],
						},
					],
				},
			],
			required: true,
		},
		{
			name: "socialLinks",
			type: "array",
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
			minRows: 1,
			required: true,
			label: {
				fr: "Réseaux sociaux",
				en: "Social links",
			},
		},
	],
	hooks: {
		afterChange: [revalidateFooterChange],
	},
	versions: {
		drafts: {
			autosave: {
				interval: 5000,
			},
			localizeStatus: true,
			schedulePublish: true,
		},
	},
};
