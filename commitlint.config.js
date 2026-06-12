const allowedTypes = ["feat", "fix", "chore", "docs", "refactor", "test", "ci", "perf", "revert"];

module.exports = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [2, "always", allowedTypes],
    "subject-empty": [2, "never"],
    "scope-empty": [2, "never"]
  }
};
