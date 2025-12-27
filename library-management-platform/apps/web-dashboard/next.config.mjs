import withPWA from 'next-pwa';

const isProd = process.env.NODE_ENV === 'production';

export default withPWA({
  dest: 'public',
  disable: !isProd,
})(
  /** @type {import('next').NextConfig} */ ({
    reactStrictMode: true,
    experimental: { appDir: true },
  }),
);
