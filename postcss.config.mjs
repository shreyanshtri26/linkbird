// postcss.config.mjs
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {}
    // autoprefixer: {} // optional
  }
};
export default config;
