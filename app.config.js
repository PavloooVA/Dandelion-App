import * as dotenv from 'dotenv'

dotenv.config()

export default {
  slug: 'dandelion',
  name: 'Dandelion-App',
  scheme: 'dandelion',
  userInterfaceStyle: "light",
  extra: {
    dandelionUrl: process.env.DANDELION_URL,
    dandelionAnonKey: process.env.DANDELION_ANON_KEY
  }
}