/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./App.js", "./src/components/**/*.{js,jsx,ts,tsx}", "./src/app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
    safelist: [
    'bg-dan-blue-400',
    'bg-dan-blue-500', 
    'bg-dan-blue-600',
    'bg-dan-red-600',
    'border-dan-blue-400',
    'border-dan-blue-500',
    'border-dan-blue-600',
    'border-dan-red-600',
    'text-dan-blue-400',
    'text-dan-blue-500',
    'text-dan-blue-600',
    'text-dan-red-600',
  ],
  theme: {
    extend: {
      colors: {
        'dan-blue-400': '#d8f0f9',
        'dan-blue-500': '#699ebb',
        'dan-blue-600': '#224c7a',
        'dan-red-600': '#A82D1D',
        
      },
      dandelion: {
        'blue-400': '#d8f0f9',
        'blue-500': '#699ebb',
        'blue-600': '#224c7a'
      }
    },
  },
  plugins: [],
}