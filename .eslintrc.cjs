module.exports = {
    env: {
        browser: true,
        es2021: true,
        jest: true,
    },
    extends: [
        'airbnb-base',
    ],
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
    },
    settings: {
        'import/resolver': {
            node: {
                extensions: ['.js'],
            },
        },
    },
    rules: {
        'linebreak-style': ['error', 'unix'],
        indent: ['error', 2],
        'import/extensions': [
            'error',
            'ignorePackages',
            {
                js: 'never',
            },
        ],
        'no-console': 'off',
        'no-param-reassign': 'off',
    },
};
