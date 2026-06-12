export default {
  moduleFileExtensions: ["js", "json", "ts"],
  rootDir: "src",
  testRegex: ".*\\.spec\\.ts$",
  transform: { "^.+\\.(t|j)s$": "ts-jest" },
  collectCoverageFrom: ["**/*.(t|j)s"],
  coverageDirectory: "../coverage",
  testEnvironment: "node",
  moduleNameMapper: {
    "^~(.*)$": "<rootDir>$1",
    "^@shared_lib_nue/shared-errors$": "<rootDir>/../packages/shared-errors/src/index.ts",
    "^@shared_lib_nue/shared-response$": "<rootDir>/../packages/shared-response/src/index.ts"
  }
};
