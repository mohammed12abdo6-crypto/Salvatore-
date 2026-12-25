// GitHub Pages serves the site from /<repository-name>; PAGES_BASE_PATH is set by the deploy workflow.
const basePath = process.env.PAGES_BASE_PATH || "";
export default { output: "export", basePath, env: { NEXT_PUBLIC_BASE_PATH: basePath } };
