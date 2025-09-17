import * as dotenv from 'dotenv'

dotenv.config()

export default {
  expo: {
    sdkVersion: '53.0.0',
    slug: 'dandelion',
    owner: 'jpablovc',
    name: 'Dandelion',
    scheme: 'dandelion',
    userInterfaceStyle: "automatic",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/dandelion.png",
    newArchEnabled: true,
    splash: {
      image: "./assets/dandelion.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      supportsTablet: true
    },
    android: {
      package: "com.pavloova.dandelion",
      adaptiveIcon: {
        foregroundImage: "./assets/dandelion.png",
        backgroundColor: "#ffffff",
      },
      edgeToEdgeEnabled: true,
      permissions: [
        "android.permission.WRITE_EXTERNAL_STORAGE",
        "android.permission.READ_EXTERNAL_STORAGE",
        "android.permission.MANAGE_EXTERNAL_STORAGE"
      ]
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    plugins: [
      "expo-router"
    ],
    extra: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseKey: process.env.SUPABASE_KEY,
      eas: {
        projectId: "8ca582c0-82ad-439a-8715-3576a59453de"
      }
    }
  }
}