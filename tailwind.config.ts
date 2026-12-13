import type { Config } from 'tailwindcss';

// Токены — из CALÉ (tailwind.config.js), без изменений: та же основа, тот же стандарт размеров.
const config: Config = {
  // Tailwind видит только классы из этих папок: новая папка с разметкой → добавить сюда.
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './config/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  corePlugins: { container: false }, // свой .container в app/globals.css
  theme: {
    screens: {
      sm: '576px',
      md: '768px',
      lg: '1000px',
      midlg: '1200px',
      xl: '1300px',
      xxl: '1460px',
      xxxl: '1600px',
      xxxxl: '1700px',
      'max-lg': { max: '999px' },
    },
    extend: {
      transitionDuration: { DEFAULT: '300ms' }, // hover по правилам md: 300 мс
      colors: {
        // состояния из UI-кита: DEFAULT → hover → active (темнеют слева направо)
        plum: { DEFAULT: '#3F2537', hover: '#2E1A28', active: '#1F0E18' },
        berry: '#B0345C',
        rose: { DEFAULT: '#EFCAD0', hover: '#E6B8C1', active: '#D9A3AE' },
        blush: '#FFF1F3',
        cream: { DEFAULT: '#F5EDE6', hover: '#EDE0D5', active: '#E3D2C4' },
        ivory: '#FFFAF7',
        muted: '#CBCBCB',
        line: '#EAEAEA',
        success: '#2E9E5B',
        error: '#E0412F',
      },
      fontFamily: {
        primary: ['var(--font-primary)', 'Montserrat', 'sans-serif'], // next/font: lib/fonts.ts
        secondary: ['var(--font-secondary)', 'sans-serif'],
      },
      fontSize: {
        10: '10px',
        11: '11px',
        12: '12px',
        13: '13px',
        14: '14px',
        15: '15px',
        16: '16px',
        18: '18px',
        19: '19px',
        20: '20px',
        22: '22px',
        24: '24px',
        26: '26px',
        30: '30px',
        35: '35px',
        40: '40px',
      },
      lineHeight: {
        100: '100%',
        110: '110%',
        120: '120%',
        125: '125%',
        130: '130%',
        140: '140%',
        150: '150%',
        155: '155%',
        160: '160%',
        165: '165%',
        170: '170%',
        175: '175%',
      },
      spacing: {
        xxs: '4px',
        xs: '8px',
        midsm: '12px',
        sm: '16px',
        midmd: '20px',
        md: '24px',
        lg: '32px',
        xl: '40px',
        xxl: '48px',
        '56px': '56px',
        '64px': '64px',
        '80px': '80px',
        '96px': '96px',
        '120px': '120px',
      },
      borderRadius: {
        8: '8px',
        12: '12px',
        16: '16px',
        18: '18px',
        20: '20px',
        22: '22px',
        24: '24px',
        25: '25px', // карточки товаров и отзывов, баннеры (ПК)
        28: '28px', // фон блока «Бренди» (моб.)
        32: '32px',
        35: '35px', // шапка (ПК)
        60: '60px',
        75: '75px', // фон «Бренди» и футер (ПК)
      },
      zIndex: {
        1: '1',
        2: '2',
        3: '3',
        5: '5',
        100: '100',
        110: '110',
        120: '120',
        130: '130',
        200: '200',
        300: '300',
      },
      keyframes: {
        toastIn: {
          '0%': { opacity: '0', transform: 'translate3d(0,-12px,0)' },
          '100%': { opacity: '1', transform: 'translate3d(0,0,0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
