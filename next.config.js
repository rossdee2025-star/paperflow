/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    // Handle Tesseract.js and other Node.js-specific modules
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        canvas: false,
        child_process: false,
      };
      
      // Fix for Tesseract.js worker
      config.resolve.alias = {
        ...config.resolve.alias,
        'tesseract.js/src/worker-script/index.js': 'tesseract.js/dist/worker.min.js',
      };
    }
    
    // Handle worker files
    config.module.rules.push({
      test: /\.worker\.js$/,
      use: { loader: 'worker-loader' },
    });

    return config;
  },
  // Enable TypeScript strict mode
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  // External packages for server-side rendering
  serverExternalPackages: ['tesseract.js'],
};

module.exports = nextConfig;