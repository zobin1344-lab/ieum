tailwind.config = {
  theme: {
    extend: {
      colors: {
        hanji: '#F6F1E7',
        paper: { DEFAULT: '#EDE4D3', deep: '#E2D6BF' },
        ink: { DEFAULT: '#1E1F2B', soft: '#4B4A57', faint: '#8A8578' },
        juhong: { DEFAULT: '#B8432B', dark: '#963421', light: '#F2DCD2' },
        jjok: { DEFAULT: '#2C4A6B', dark: '#1F3650', light: '#DCE3EA' },
        brass: '#A8814A',
      },
      fontFamily: {
        serif: ['"Noto Serif KR"', 'serif'],
        sans: ['Pretendard', '"Apple SD Gothic Neo"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1200px' },
    },
  },
};
