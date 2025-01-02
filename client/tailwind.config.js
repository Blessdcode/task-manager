/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        transparent: "transparent",
        other: "#02148a",
        gold: "#EBA352",
        whiteSmoke: "#F5F8FF",
        lightgreen: "#7bfd79",
        cta: "#F24E1E",
        pink: "#FF6767",
        pinkDark: "#ff9e9e",
        blue: "#0225ff",
        lightGray: "#747474",
        darkGray: "#A1A3AB",
        green: "#05A301",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        poppins: ["Poppins", "system-ui"],
      },
      animation: {
        slide: "slide 10s linear infinite forwards", // 10s duration for smooth scrolling
      },
      keyframes: {
        slide: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-600px)" },
        },
      },
    },
  },
  plugins: [],
};
