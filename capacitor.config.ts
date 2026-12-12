import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.moontv.app',
  appName: 'MoonTV',
  webDir: 'launcher',
  server: {
    // LAN / self-hosted servers are commonly plain HTTP.
    cleartext: true,
    // Keep the configured backend inside the WebView instead of opening a browser.
    allowNavigation: ['*', 'http://*'],
    // Return to the bundled setup page when the backend cannot be loaded.
    errorPath: 'index.html',
  },
};

export default config;
