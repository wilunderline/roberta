/** @type {import('tailwindcss').Config} */
import plugin from 'tailwindcss/plugin';

export default {
  // ATENÇÃO: Corrigido o aviso do "content"
  // Esta seção diz ao Tailwind quais arquivos ele deve escanear para classes CSS.
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Garante que todos os seus componentes sejam escaneados
  ],
  
  // O modo escuro será baseado na classe '.dark'
  darkMode: ["class"],
  
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // MAPEAMENTO DE CORES: Garante que as classes "border-border" e "outline-ring" sejam geradas
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        // ... adicione todas as outras cores que você definiu no App.css aqui, usando o formato "hsl(var(--nome-da-variavel))"
        // Exemplo:
        // secondary: {
        //   DEFAULT: "hsl(var(--secondary))",
        //   foreground: "hsl(var(--secondary-foreground))",
        // },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        // Adicione animações customizadas que você usará
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "slide-up": "slideUp 0.8s ease-out",
      },
    },
  },
  plugins: [
    // 1. O plugin 'tailwindcss-animate'
    require("tailwindcss-animate"), 
    
    // 2. Plugin customizado para a variante 'dark' (se você o moveu do CSS)
    plugin(function({ addVariant }) {
      // Exemplo de variante customizada se você estiver usando um seletor específico
      // adicione aqui a lógica do seu antigo @custom-variant se for necessária.
    }),
  ],
};
