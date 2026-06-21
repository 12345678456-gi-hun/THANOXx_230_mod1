import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { neon: "#00FF00", bg: "#050805", panel: "rgba(10,18,10,0.72)" },
      boxShadow: { neon: "0 0 18px rgba(0,255,0,0.45), 0 0 40px rgba(0,255,0,0.15)" },
      keyframes: {
        glitch: {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-1px, 1px)" },
          "40%": { transform: "translate(-2px, -1px)" },
          "60%": { transform: "translate(2px, 1px)" },
          "80%": { transform: "translate(1px, -1px)" },
          "100%": { transform: "translate(0)" }
        },
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 12px rgba(0,255,0,.15)" },
          "50%": { boxShadow: "0 0 26px rgba(0,255,0,.55)" }
        }
      },
      animation: {
        glitch: "glitch 0.8s infinite",
        pulseGlow: "pulseGlow 2.6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
export default config;
