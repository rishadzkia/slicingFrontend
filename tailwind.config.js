import formsPlugin from "@tailwindcss/forms";
import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html"],
  darkMode: "class", // Menggunakan 'class' untuk dark mode
  theme: {
    extend: {
      colors: {
        // Palet Warna Light Mode (Sesuai Desain)
        primary: {
          DEFAULT: "#3B82F6", // Biru utama dari tombol
          light: "#60A5FA",
          dark: "#2563EB",
        },
        secondary: {
          DEFAULT: "#F8F9FA", // Background abu-abu muda
          dark: "#E9ECEF",
        },
        accent: {
          DEFAULT: "#F59E0B", // Kuning/Gold dari bintang
          dark: "#D97706",
        },
        neutral: {
          light: "#F8F9FA",
          DEFAULT: "#343A40", // Teks
          dark: "#212529", // Footer/Top bar
        },
        // Palet Warna Dark Mode (Tone Lembut)
        "dark-primary": {
          DEFAULT: "#3B82F6",
          light: "#60A5FA",
          dark: "#2563EB",
        },
        "dark-secondary": {
          DEFAULT: "#1F2937", // Latar belakang section (abu gelap)
          dark: "#111827",
        },
        "dark-accent": {
          DEFAULT: "#F59E0B",
          dark: "#D97706",
        },
        "dark-neutral": {
          light: "#4B5563",
          DEFAULT: "#374151", // Latar belakang footer/top bar
          dark: "#1F2937", // Latar belakang utama
        },
        "dark-base": {
          100: "#111827", // bg-body
          200: "#1F2937", // bg-card
          300: "#374151", // border
          text: "#E5E7EB", // text-body
          heading: "#FFFFFF", // text-heading
        },
        // Warna semantik tambahan
        info: { DEFAULT: "#0EA5E9", dark: "#0284C7" },
        success: { DEFAULT: "#10B981", dark: "#059669" },
        warning: { DEFAULT: "#F59E0B", dark: "#D97706" },
        danger: { DEFAULT: "#EF4444", dark: "#DC2626" },
      },
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        serif: ["Playfair Display", ...defaultTheme.fontFamily.serif],
      },
      // Untuk gambar hero
      backgroundImage: {
        "hero-pattern":
          "url('https://placehold.co/1920x450/0a192f/9ca3af?text=Hajj+Umrah+Hero')",
      },
    },
  },
  plugins: [formsPlugin],
};
