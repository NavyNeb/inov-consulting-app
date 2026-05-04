module.exports = function (api) {
    api.cache(true);
    return {
      presets: [
        ["babel-preset-expo", { jsxImportSource: "nativewind" }],
        "nativewind/babel",
      ],
      plugins: [
        // Reanimated v4: this plugin re-exports `react-native-worklets/plugin`;
        // do not add both or Babel reports "Duplicate plugin detected".
        "react-native-reanimated/plugin",
      ],
    };
  };