/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: "#3b82f6", // Tailwind blue-500
        secondary: "#9333ea", // purple-600
        accent: "#f59e0b", // amber-500
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #3b82f6 0%, #9333ea 100%)",
        "skills-bg": "linear-gradient(120deg, #f9fafb 0%, #dbeafe 100%)",
        "projects-bg": "linear-gradient(120deg, #ede9fe 0%, #f3e8ff 100%)",
        "contact-bg": "linear-gradient(120deg, #f0fdf4 0%, #dcfce7 100%)",
      },
    },
  },
  plugins: [],
};
