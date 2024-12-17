import { MantineSpacing, rem } from '@mantine/core';

export const BREAKPOINTS = {
  XS: '36em',
  SM: '48em',
  MD: '62em',
  LG: '75em',
  XL: '87.5em',
};

export const ICON_SIZE = {
  XS: 12,
  SM: 16,
  MD: 18,
  LG: 20,
  XL: 24,
};

export const SIZE_CONFIG: {
  PADDING_X: MantineSpacing;
  PADDING_MO: MantineSpacing;
  DIS: string;
  TITLE_SIZE: string;
  TITLE_SIZE1: string;
  SECTION_SPACE: string;
} = {
  DIS: rem(20),

  PADDING_X: 50,
  PADDING_MO: 10,

  TITLE_SIZE: '9vw',
  TITLE_SIZE1: '10vw',

  SECTION_SPACE: rem(80),
};
