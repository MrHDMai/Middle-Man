import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      container:{
        center: true,
        padding: "15px"
      },
      colors: {
        accent:"#FFBF9C",
        blackish:"#1b1b1b",
        
        darkBg: "#121212",
        darkText: "#FFF",
        darkButton: "#121212",
        lightBg: "#FFF",
        lightText: "#121212" 
      },
      fontFamily: {
        cursive:['"Dancing Script"', 'cursive'],
      }
    },
  },
  plugins: [],
};
export default config;
