const config = {
  "*.{ts,tsx,js,jsx,mjs,cjs}": [
    "prettier --write",
    "eslint --fix --max-warnings=0 --no-warn-ignored",
  ],
  "*.{css,md,mdx,json,yml,yaml}": ["prettier --write"],
};

export default config;
