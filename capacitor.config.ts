import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mysteamy.app',
  appName: 'My Steamy',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
      launchAutoHide: false, // ← agrega esto
      backgroundColor: '#000000',
      showSpinner: false,
    }
  }
};

export default config;
