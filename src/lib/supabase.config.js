import { createClient } from '@supabase/supabase-js'
import Constants from 'expo-constants'

const supabaseUrl = Constants.expoConfig?.extra?.dandelionUrl
const supabaseKey = Constants.expoConfig?.extra?.dandelionAnonKey

const supabase = createClient(supabaseUrl, supabaseKey)

export { supabase }