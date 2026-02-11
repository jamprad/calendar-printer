export default {
  "*.{ts,tsx}": (files) => [`eslint --fix ${files.join(" ")}`],
  "*.{json,md,css}": "prettier --write",
}
