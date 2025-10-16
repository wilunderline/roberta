// postcss.config.js (ES Module format para Vite)
export default {
  plugins: {
    'postcss-import': {},
    // Adicionamos plugins para tratar as regras não-padrão:
    'postcss-nesting': {}, 
    'postcss-custom-properties': {}, 
    // O Tailwind deve vir por último para processar as @layers e @applies
    tailwindcss: {},
    autoprefixer: {},
  },
};
