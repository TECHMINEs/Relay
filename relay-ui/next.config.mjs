// `next dev` serves the console at /. Builds are the GitHub Pages export under /Relay.
const basePath = process.env.NODE_ENV === 'development' ? '' : '/Relay';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  // Keep `next dev` from writing its own notes file into the repo
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
