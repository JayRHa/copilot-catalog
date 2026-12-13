const {defineConfig} = require('@playwright/test');

const baseURL = 'http://127.0.0.1:18976';
module.exports = defineConfig({
    testDir: './tests',
    workers: 1,
    use: {baseURL, permissions: ['clipboard-read', 'clipboard-write']},
    webServer: {
        command: 'python3 -m http.server 18976 --bind 127.0.0.1 --directory docs',
        url: baseURL,
        timeout: 15_000
    }
});
