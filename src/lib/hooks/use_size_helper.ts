import { rem } from '@mantine/core';
import { useMediaQuerys } from './use_media_querys';

export const useSizeHelper = () => {
  const mediaQuerys = useMediaQuerys();

  return [
    {
      TITLE_1: rem(mediaQuerys.MD ? '5vw' : '8vw'),
      TITLE_2: rem(mediaQuerys.MD ? '4vw' : '8vw'),
      TITLE_3: rem(mediaQuerys.MD ? '2.5vw' : '8vw'),
      TITLE_3_5: rem(mediaQuerys.MD ? '2vw' : '8vw'),
      TITLE_4: rem(mediaQuerys.MD ? '1.5vw' : '5vw'),

      TEXT_0_5: rem(mediaQuerys.MD ? '1.5vw' : '4vw'),
      TEXT_1: rem(mediaQuerys.MD ? '1.4vw' : '4vw'),
      TEXT_2: rem(mediaQuerys.MD ? '1.1vw' : '4vw'),
    },
    mediaQuerys,
  ] as const;
};
