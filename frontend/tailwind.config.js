/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        skysoft: "#DBEAFE",
        slategray: "#6B7280",
        ink: "#0F172A",
        cloud: "#F8FBFF",
      },
      boxShadow: {
        soft: "0 20px 45px -25px rgba(37, 99, 235, 0.28)",
        card: "0 18px 40px -28px rgba(15, 23, 42, 0.28)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(37,99,235,0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(219,234,254,0.9), transparent 35%)",
        "surface-glow":
          "linear-gradient(135deg, rgba(255,255,255,0.92), rgba(219,234,254,0.65))",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
