import localFont from 'next/font/local';

const TWKLausanne = localFont({
  src: [
    {
      weight: '200',
      path: '../../public/font/TWKLausanne-200.32a2f.woff2',
    },
    {
      weight: '300',
      path: '../../public/font/TWKLausanne-300.13be0.woff2',
    },
  ],
});

export const FONTS = {
  TWK: TWKLausanne.style.fontFamily,
};
