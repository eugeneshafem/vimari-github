/** @type {import('tailwindcss').Config} */
// Токены Vimari — из UI-кита Figma (Colors 49:129, Typography 49:204, States 56:129).
module.exports = {
  // relative: пути считаются от этого файла, а не от папки, где запущена сборка
  content: { relative: true, files: ['./*.html', './js/scripts.js'] },
  theme: {
    screens: {
      sm: '576px',
      md: '768px',
      lg: '1000px', // главный брейкпоинт: мобильная ↔ десктопная раскладка баннера и услуг
      midlg: '1200px', // шапка ПК: ниже 1200 ряд контактов не помещается — мобильная шапка с бургером
      xl: '1300px',
      xxl: '1460px',
      xxxl: '1600px',
      xxxxl: '1700px',
      'max-lg': { max: '999px' },
      'max-midlg': { max: '1199px' },
    },
    container: false,
    extend: {
      colors: {
        ink: '#1A1A1A', // color/ink — основной текст, иконки, обводки
        muted: '#767676', // color/muted — подписи
        // color/accent + состояния кнопки из States: hover → active
        accent: { DEFAULT: '#E23C63', hover: '#C92F55', active: '#B02849' },
        logo: '#FD5778', // color/logo
        banner: '#FFE7EF', // color/banner — фон баннера
        sage: '#EEF3EC', // color/sage — фон «Наши услуги»
        secondary: '#444444', // text/secondary — описание в баннере
        subtitle: '#494949', // logo/subtitle — «косметологія»
        divider: '#EEEEEE', // line/divider — разделители в мобильном меню
        dot: { DEFAULT: '#DDDDDD', hover: '#9E9E9E' }, // pagination/inactive и hover полоски
      },
      fontFamily: {
        primary: ['Montserrat', 'sans-serif'],
        script: ['"Marck Script"', 'cursive'], // акцентные слова заголовков
        serif: ['"PT Serif"', 'serif'], // подпись логотипа
      },
      fontSize: {
        11: '11px',
        12: '12px',
        13: '13px',
        14: '14px',
        15: '15px',
        16: '16px',
        17: '17px',
        18: '18px',
        20: '20px',
      },
      lineHeight: {
        100: '100%',
        120: '120%',
        122: '122%',
        125: '125%',
        140: '140%',
        155: '155%',
        160: '160%',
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
      },
      zIndex: {
        1: '1',
        2: '2',
        5: '5',
        100: '100',
        110: '110',
        120: '120',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)', // --ease из States
      },
      transitionDuration: {
        DEFAULT: '250ms', // --dur из States
      },
    },
  },
  plugins: [],
};
