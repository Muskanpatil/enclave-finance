/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        // This gives you a perfect foundation for that clean, soft-shadow SaaS aesthetic later
        boxShadow: {
          'saas': '0px 4px 20px rgba(0, 0, 0, 0.05)', 
        }
      },
    },
    plugins: [],
  }