module.exports = {
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: "tsconfig.json",
    tsconfigRootDir: __dirname,
    sourceType: "module"
  },
  plugins: ["@typescript-eslint", "import"],
  extends: ["plugin:@typescript-eslint/recommended-type-checked"],
  rules: {
    "import/no-restricted-paths": [
      "error",
      {
        zones: [
          { target: "./src/domain", from: "./src/application" },
          { target: "./src/domain", from: "./src/adapters" },
          { target: "./src/domain", from: "./src/infrastructure" },
          { target: "./src/application", from: "./src/adapters" },
          { target: "./src/application", from: "./src/infrastructure" }
        ]
      }
    ],
    "import/no-cycle": ["error", { maxDepth: 10 }],
    "complexity": ["error", { max: 10 }],
    "@typescript-eslint/explicit-function-return-type": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }]
  }
};
