import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@railways/config', '@railways/contracts', '@railways/domain'],
};

export default nextConfig;
