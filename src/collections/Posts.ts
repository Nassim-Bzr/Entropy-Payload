import type { CollectionConfig } from "payload";
import { 
  CompanyInfo, 
  CitationClient, 
  H2Block,
  H3Block, 
  BlocTexte, 
  InputRecherche, 
  ButtonCTA, 
  ContainerImage,
  LiBlock,
  BulletList
} from "@/blocks";

export const Posts: CollectionConfig = {
	slug: "posts",
	admin: {
		useAsTitle: "title",
		livePreview: {
			url: ({ data }) => `http://localhost:3000/posts/${data?.id}`,
		},
	},
	access: {
		read: () => true, // tout le monde peut lire
		create: ({ req }) => !!req.user, // user connecté seulement
		update: ({ req }) => !!req.user, 
		delete: ({ req }) => !!req.user,
	},
	fields: [
		{
			name: "title",
			label: "Titre",
			type: "text",
			required: true,
		},
		{
			name: "status",
			label: "Statut",
			type: "select",
			options: [
				{
					label: "Brouillon",
					value: "draft",
				},
				{
					label: "Publié",
					value: "published",
				},
			],
			defaultValue: "draft",
			admin: {
				position: "sidebar",
			},
		},
		{
			name: "content",
			label: "Contenu",
			type: "richText",
			required: true,
		},
		{
			name: "coverImage",
			label: "Image de couverture",
			type: "upload",
			relationTo: "media",
		},
		{
			name: "author",
			label: "Auteur",
			type: "relationship",
			relationTo: "users",
			required: true,
			access: {
				update: ({ req, id }) => {
					if (req.user?.role === "admin") return true;
					return req.user?.id === id;
				},
			},
		},
		{
			name: "publishedAt",
			label: "Date de publication",
			type: "date",
		},
		{
			name: "layout",
			type: "blocks",
			blocks: [
				CompanyInfo,
				CitationClient,
				H2Block,
				H3Block,
				BlocTexte,
				InputRecherche,
				ButtonCTA,
				ContainerImage,
				LiBlock,
				BulletList
			],
		},
	],
	hooks: {
		beforeChange: [
			({ req, operation, data }) => {
				if (operation === "create" && req.user) {
					return {
						...data,
						author: req.user.id,
					};
				}
				return data;
			},
		],
	},
};
