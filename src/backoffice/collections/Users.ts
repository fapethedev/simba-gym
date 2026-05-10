import type { CollectionConfig } from "payload";

import { adminsAndUser } from "@/backoffice/access/adminsAndUser";
import { admins } from "@/backoffice/access/admins";
import { user } from "@/backoffice/access/user";
import { protectRoles } from "@/backoffice/hooks/protectRoles";
import {
	FixedToolbarFeature,
	HorizontalRuleFeature,
	InlineToolbarFeature,
	lexicalEditor,
} from "@payloadcms/richtext-lexical";

export const Users: CollectionConfig = {
	slug: "users",
	access: {
		read: adminsAndUser,
		create: admins,
		update: adminsAndUser,
		delete: admins,
		unlock: admins,
		admin: user,
	},
	auth: {
		tokenExpiration: 30 * 60,
		maxLoginAttempts: 3,
		lockTime: 2 * 60 * 60 * 1000,
		cookies: {
			sameSite: "None",
			secure: true,
			domain: process.env.COOKIE_DOMAIN,
		},
		useAPIKey: true,
	},
	admin: {
		defaultColumns: ["name", "email"],
		useAsTitle: "email",
	},
	labels: {
		singular: {
			en: "User",
			fr: "Utilisateur",
		},
		plural: {
			en: "Users",
			fr: "Utilisateurs",
		},
	},
	fields: [
		{
			name: "email",
			type: "email",
			required: true,
			unique: true,
			access: {
				read: adminsAndUser,
				update: admins,
			},
		},
		{
			name: "avatar",
			type: "relationship",
			relationTo: "media",
			admin: {
				components: {
					Cell: "@/components/payload/avatar",
				},
			},
		},
		{
			type: "row",
			fields: [
				{
					name: "lastName",
					label: {
						fr: "Nom",
						en: "Last Name",
					},
					type: "text",
					admin: {
						width: "50%",
					},
				},
				{
					name: "firstName",
					label: {
						fr: "Prénoms",
						en: "First Name",
					},
					type: "text",
					admin: {
						width: "50%",
					},
				},
			],
		},
		{
			name: "roles",
			type: "select",
			hasMany: true,
			saveToJWT: true,
			access: {
				read: admins,
				update: admins,
				create: admins,
			},
			hooks: {
				beforeChange: [protectRoles],
			},
			options: [
				{
					label: {
						fr: "Administrateur",
						en: "Admin",
					},
					value: "admin",
				},
				{
					label: {
						fr: "Utilisateur",
						en: "User",
					},
					value: "user",
				},
			],
		},
		{
			name: "name",
			type: "text",
			label: {
				fr: "Nom Complet",
				en: "Full Name",
			},
			virtual: true,
			admin: {
				readOnly: true,
			},
			hooks: {
				afterRead: [
					({ siblingData }) => {
						const fn = siblingData.firstName || "";
						const ln = siblingData.lastName || "";
						return `${fn} ${ln}`.trim();
					},
				],
			},
		},
		{
			name: "about",
			type: "richText",
			editor: lexicalEditor({
				features: ({ rootFeatures }) => {
					return [
						...rootFeatures,
						FixedToolbarFeature(),
						InlineToolbarFeature(),
						HorizontalRuleFeature(),
					];
				},
			}),
			label: {
				fr: "À Propos",
				en: "About",
			},
		},
		{
			name: "slogan",
			type: "text",
			label: {
				fr: "Slogan",
				en: "Slogan",
			},
			maxLength: 30,
		},
		// {
		// 	name: "authoredPosts",
		// 	type: "join",
		// 	label: {
		// 		fr: "Articles publiés",
		// 		en: "Articles published",
		// 		es: "Publicaciones",
		// 		de: "Beiträge",
		// 	},
		// 	collection: "posts",
		// 	on: "authors",
		// 	defaultSort: "title",
		// 	defaultLimit: 6,
		// 	maxDepth: 2,
		// }
	],
	hooks: {
		afterChange: [
			async ({ doc, data, operation, req }) => {
				if (operation !== "create") {
					return doc;
				}

				const email = (data as any).email;
				const password = (data as any).password;

				if (!email || !password) {
					return doc;
				}

				try {
					const { token, user } = await req.payload.login({
						collection: "users",
						data: { email, password },
						req,
					});

					return {
						...doc,
						token,
						user,
					};
				} catch (err: any) {
					console.error(
						"loginAfterCreate error during payload.login:",
						err,
					);

					return doc;
				}
			},
		],
	},
	timestamps: true,
};
