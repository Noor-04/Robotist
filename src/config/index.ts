import { type MantineColorScheme } from '@mantine/core';
import { type MetaTagsProps } from '@/components/indie/meta_tags';

/**
 * `GTAG`: Will enable Google Analytics.
 */
export const CONFIG: {
  THEME: MantineColorScheme;
  FORCE_THEME: boolean;
  META: MetaTagsProps;
  GTAG: string | null;
} = {
  THEME: 'light',
  FORCE_THEME: true,
  META: {
    title: 'Robotist Group',
    description: 'I.T. consultancy accelerating digital transformations, optimizing costs, and streamlining timelines for seamless implementation.',
    url: 'https://robotistgroup.com/',
    image: 'https://robotistgroup.com//banner.png',
    twitterHandle: '@robotist.group',
    siteName: 'Robotist Group',
  },
  GTAG: null,
};
