import type { Config } from "tailwindcss";
import pominPreset from "./pomin-tailwind-preset";

const config: Config = {
  presets: [pominPreset as Config],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
};

export default config;
