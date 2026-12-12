import type { CapacitorConfig } from '@capacitor/cli';

const serverUrl = process.env.PUBLIC_URL || 'http://45.142.166.74:3000';

const config: CapacitorConfig = {
  appId: 'com.moontv.app',
  appName: 'MoonTV',
  webDir: 'public',
  server: {
    url: serverUrl,
    cleartext: serverUrl.startsWith('http://')
  }
};

export default config;
