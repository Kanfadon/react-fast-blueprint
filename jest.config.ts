const jestConfig = {
    testEnvironment: 'jsdom',
    collectCoverage: true,
    setupFilesAfterEnv: ['<rootDir>/jest-setup.ts'],
    transformIgnorePatterns: ['/node_modules/(?!(uuid)/)'],
    preset: 'ts-jest',
    moduleDirectories: ['node_modules', '<rootDir>'],
    moduleNameMapper: {
        '\\.(css|less)$': 'identity-obj-proxy',
    },
    transform: {
        '.+\\.(css|scss|png|jpg|svg)$': 'jest-transform-stub',
    },
};

export default jestConfig;
