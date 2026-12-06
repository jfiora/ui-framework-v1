// El showcase (apps/showcase) exporta la versión web bajo un subpath: EXPO_BASE_URL=/previews/<app>
module.exports = ({ config }) => ({
  ...config,
  experiments: { ...config.experiments, baseUrl: process.env.EXPO_BASE_URL || undefined },
});
