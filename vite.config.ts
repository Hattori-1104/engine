import { defineConfig } from "vite-plus"

export default defineConfig({
	root: "./playground",
	fmt: {
		semi: false,
		sortImports: true,
		sortPackageJson: true,
		tabWidth: 2,
		trailingComma: "all",
		useTabs: true,
	},
	lint: {
		jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",
			"unicorn/no-empty-file": "allow",
			"no-unused-vars": "warn",
		},
		options: { typeAware: true, typeCheck: true },
	},
})
