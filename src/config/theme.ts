import { createTheme } from '@mantine/core';
import { FONTS } from './font';

export const COLOR = {
  GHOST: '#d7d7d9',
  BLACK: '#141414',
  GRAY: '#f4f4f6',
};

export const MantineTheme = createTheme({
  fontFamily: FONTS.TWK,
  fontFamilyMonospace: FONTS.TWK,

  black: COLOR.BLACK,

  headings: {
    fontFamily: FONTS.TWK,
    fontWeight: '300',
  },

  components: {
    Button: {
      defaultProps: {
        radius: 'xl',
        color: COLOR.BLACK,
        variant: 'filled',
        px: 'xl',
      },
    },

    Divider: {
      defaultProps: {
        color: 'gray.5',
      },
    },

    Text: {
      defaultProps: {
        lh: 1.3,
        fw: 'lighter',
      },
    },

    TextInput: {
      defaultProps: {
        classNames: {
          wrapper: 'placeholder-col',
        },
      },
    },
  },
  // autoContrast: true,
});
