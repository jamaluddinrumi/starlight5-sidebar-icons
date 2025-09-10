// @ts-check
import { defineConfig } from "astro/config";
import UnoCSS from "unocss/astro";
import Icons from "starlight-plugin-icons";

// https://astro.build/config
export default defineConfig({
	integrations: [
		UnoCSS(),
		Icons({
			sidebar: true,
			extractSafelist: true,
			starlight: {
				title: "My Docs",
				social: [
					{
						icon: "github",
						label: "GitHub",
						href: "https://github.com/withastro/starlight",
					},
				],
				sidebar: [
					{
						label: "Guides",
						items: [
							// Each item here is one entry in the navigation menu.
							{ label: "Example Guide", slug: "guides/example" },
						],
					},
					{
						icon: "mdi:book",
						label: "Reference",
						autogenerate: { directory: "reference" },
					},
				],
			},
		}),
	],
});
