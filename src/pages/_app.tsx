import '@mantine/core/styles.css';
import '@/styles/globals.css';
import '@mantine/notifications/styles.css';
import '@mantine/nprogress/styles.css';
import '@mantine/carousel/styles.css';

import dynamic from 'next/dynamic';

import type { AppProps } from 'next/app';
import Head from 'next/head';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { NavigationProgress, nprogress } from '@mantine/nprogress';
import { MantineProvider } from '@mantine/core';
import { Notifications } from '@mantine/notifications';
import { ModalsProvider } from '@mantine/modals';
import { CONFIG } from '@/config';
import { MetaTagsComp } from '@/components/indie/meta_tags';
import { MantineTheme } from '@/config/theme';

const GoogleAnalytics = dynamic(
  () =>
    import('@/components/indie/google_analytics').then(
      (comp) => comp.GoogleAnalytics
    ),
  {
    ssr: false,
  }
);

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    const startProgress = () => {
      nprogress.start();
    };

    const completeProgress = () => {
      nprogress.complete();
    };

    router.events.on('routeChangeStart', startProgress);
    router.events.on('routeChangeComplete', completeProgress);
    router.events.on('routeChangeError', completeProgress);

    return () => {
      router.events.off('routeChangeStart', startProgress);
      router.events.off('routeChangeComplete', completeProgress);
      router.events.off('routeChangeError', completeProgress);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        <title>{CONFIG.META.title}</title>

        <MetaTagsComp {...CONFIG.META} />

        <link rel="icon" href="/X.png" />

        {CONFIG.GTAG && <GoogleAnalytics gtag={CONFIG.GTAG} />}
      </Head>

      <MantineProvider
        theme={MantineTheme}
        defaultColorScheme={CONFIG.THEME}
        {...(CONFIG.FORCE_THEME && {
          forceColorScheme: (CONFIG.THEME = 'light'),
        })}
      >
        <ModalsProvider>
          <NavigationProgress color="red" size={5} />

          <Notifications />

          <Component {...pageProps} />
        </ModalsProvider>
      </MantineProvider>
    </>
  );
}
