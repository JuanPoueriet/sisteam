import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.virteex.mobile',
  appName: 'Virteex Mobile',
  webDir: '../../../dist/apps/core/client-mobile',
  server: {
    androidScheme: 'https'
  }
};

export default config;