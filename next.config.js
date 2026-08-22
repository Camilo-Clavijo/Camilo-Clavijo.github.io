/** @type {import('next').NextConfig} */

// ⚠️ Si despliegas en https://<usuario>.github.io/<repo>/ (proyecto, no user page),
// descomenta y ajusta basePath/assetPrefix con el nombre de tu repositorio.
const repoName = "mi-portafolio";
const isGithubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // basePath: isGithubActions ? `/${repoName}` : "",
  // assetPrefix: isGithubActions ? `/${repoName}/` : "",
};

module.exports = nextConfig;
