/** @type {import('next').NextConfig} */
const path = require('path');

// Désactiver Turbopack explicitement
process.env.TURBOPACK = '0';

const nextConfig = {
  reactStrictMode: true,
  
  // Configuration pour les chemins d'importation
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, 'src'),
    };
    return config;
  },
  
  // Désactiver le cache pour le développement
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
  
  // Désactiver les fonctionnalités expérimentales problématiques
  experimental: {}
};

module.exports = nextConfig;
