/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Yeni mavi rənglər
        "blue-800": "#1e3a8a",
        "blue-700": "#1d4ed8",
        "blue-600": "#2563eb",
        "blue-500": "#3b82f6",
        "blue-200": "#bfdbfe",
        // Yeni ağ fon
        "white-smoke": "#f5f5f5",
      },
    },
  },
  plugins: [],
};