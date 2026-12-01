import eslintReact from "@eslint-react/eslint-plugin";
import stylistic from "@stylistic/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import globals from "globals";
import jsxA11yX from "eslint-plugin-jsx-a11y-x";
import importX from "eslint-plugin-import-x";

export default [
    {
        ignores: [
            "**/node_modules",
            "**/package-lock.json",
            "**/coverage",
            "**/.eslintcache",
            "**/.DS_Store",
            "**/.vscode",
            "**/lerna-debug.log",
            "**/npm-debug.log*",
            "**/yarn-debug.log*",
            "**/yarn-error.log*",
            "**/storybook-static",
            "**/dist",
            "**/lib",
            "**/*.d.ts",
            "**/*.js.map",
            "**/*.js",
            "packages/**/src/**/*.mjs",
        ],
    },
    jsxA11yX.configs.recommended,
    importX.flatConfigs.recommended,
    {
        files: ["**/*.ts", "**/*.tsx"],
        plugins: {
            "@eslint-react": eslintReact,
            "@stylistic": stylistic,
        },

        linterOptions: {
            reportUnusedDisableDirectives: "off"
        },

        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.jest,
                ...globals.node,
                jest: false,
            },

            parser: tsParser,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
        },

        rules: {
            semi: "off",
            "arrow-parens": "off",
            "default-param-last": "off",
            "prefer-object-spread": "off",
            "class-methods-use-this": "off",
            "function-paren-newline": 0,
            "function-call-argument-newline": "off",
            "operator-linebreak": "off",
            "implicit-arrow-linebreak": "off",
            "import-x/no-dynamic-require": "warn",
            "import-x/no-nodejs-modules": "off",
            "no-else-return": "off",
            "object-curly-newline": "off",
            "no-multiple-empty-lines": "off",
            "no-trailing-spaces": "off",
            "no-restricted-globals": "off",
            "no-unused-vars": "off",
            "lines-between-class-members": "off",
            "no-undef": "off",
            "prefer-destructuring": "off",
            "jsx-a11y-x/anchor-is-valid": 0,
            "jsx-a11y-x/click-events-have-key-events": 0,
            "jsx-a11y-x/label-has-associated-control": 0,
            "jsx-a11y-x/control-has-associated-label": 0,
            "jsx-a11y-x/no-noninteractive-element-interactions": 0,
            "jsx-a11y-x/no-noninteractive-tabindex": 0,
            "jsx-a11y-x/no-static-element-interactions": 0,

            "@stylistic/jsx-tag-spacing": ["error", {
                beforeSelfClosing: "always",
            }],

            "import-x/no-relative-packages": 0,
            "import-x/extensions": 0,
            "import-x/named": 0,
            "import-x/no-named-as-default": 0,

            "import-x/no-unresolved": [0, {
                ignore: ["^react-bootstrap-table"],
            }],

            "import-x/prefer-default-export": 0,
            "import-x/no-extraneous-dependencies": 0,
            quotes: "off",
            indent: "off",

            "max-len": ["warn", {
                code: 600,
            }],

            "no-param-reassign": "off",
            "no-nested-ternary": "off",
            "no-return-assign": "off",
            "comma-dangle": "off",
            "space-before-function-paren": "off",
            "no-confusing-arrow": "off",
        },
    }
];