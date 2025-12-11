module.exports = {
    extends: ["airbnb-base"],
    env: {
        browser: false,
        node: true,
        es2021: true
    },
    parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
    },
    ignorePatterns: ["dist"]
};
