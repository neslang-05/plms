const baseConfig = require('../../tailwind.config');
module.exports = { ...baseConfig, content: ['../../packages/ui/src/**/*.{ts,tsx}', './app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'] };
