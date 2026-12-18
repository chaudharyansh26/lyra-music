// Extends app.json. EXPO_PREVIEW_ORIGIN lets a hosted preview origin load
// dev-server assets (for example icon fonts) without changing app.json.
const appJson = require('./app.json');

module.exports = ({ config }) => {
  const base = config ?? appJson.expo;
  const previewOrigin = process.env.EXPO_PREVIEW_ORIGIN;
  if (!previewOrigin) return base;
  return {
    ...base,
    extra: {
      ...(base.extra ?? {}),
      router: {
        ...(base.extra?.router ?? {}),
        origin: previewOrigin,
      },
    },
  };
};
