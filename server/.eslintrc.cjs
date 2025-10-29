module.exports = {
  extends: ["eslint:recommended", "plugin:import/errors"],
  rules: {
    "import/no-unresolved": "error",
  },
  settings: {
    "import/resolver": {
      typescript: {
        project: "./tsconfig.json"
      },
    },
  },
};
