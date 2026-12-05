// Tailwind is compiled once into index.html (no CDN at runtime). After adding new utility classes, run:
//   npx tailwindcss@3.4.17 -c tailwind.config.js -i tailwind.css -o /tmp/tw.css --minify
// and paste /tmp/tw.css into the <style> block marked "Tailwind utilities" at the end of <head>.
module.exports = {
  content: ['./index.html'],
  theme: { extend: { colors: { slate: {
    50: '#fafafa', 100: '#f5f5f7', 200: '#e5e5ea', 300: '#d1d1d6', 400: '#aeaeb2',
    500: '#8e8e93', 600: '#636366', 700: '#48484a', 800: '#2c2c2e', 900: '#1c1c1e', 950: '#000000'
  } } } },
};
