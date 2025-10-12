import tseslint from "typescript-eslint";
export default [
    {
        ignores: ['dist/**','node_modules/**',"build/**"]
    },
    ...tseslint.configs.recommended,
    {
        files: ["**/*.tsx","**/*.ts"],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                project: "./tsconfig.json"
            }
        },
        rules: {
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-unused-vars": ['error', {
        argsIgnorePattern: '^_',}]
        }
    },
    {
        files: ["**/*.js","**/*.ts"],
        rules: {
            semi: "error",
            "no-unused-vars": "warn"
        }
    }
];