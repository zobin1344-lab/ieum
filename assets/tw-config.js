tailwind.config = {
  theme: {
    extend: {
      colors: {
        sand: '#F5F4F0',          // 기본 배경
        panel: { DEFAULT: '#ECEAE4', deep: '#E3E0D8' },
        line: '#DDD9D1',
        ink: { DEFAULT: '#1A1716', soft: '#4A4643', muted: '#6F6A64', faint: '#9C978F' },
        night: { DEFAULT: '#1B1817', 2: '#242120', 3: '#2E2A28', line: '#3A3532' },
        juhong: { DEFAULT: '#E1582B', dark: '#C64A20', light: '#FBE6DC' },
        olive: { DEFAULT: '#5F6B38', light: '#8FB07A' },
        sky: '#9DB8D6',
      },
      fontFamily: {
        sans: ['Pretendard Variable', 'Pretendard', '"Apple SD Gothic Neo"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
    },
  },
};
