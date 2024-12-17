import { Head, Html, Main, NextScript } from 'next/document';
import { ColorSchemeScript } from '@mantine/core';
import { CONFIG } from '@/config';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <ColorSchemeScript
          defaultColorScheme={CONFIG.THEME}
          {...(CONFIG.FORCE_THEME && {
            forceColorScheme: CONFIG.THEME === 'dark' ? 'dark' : 'light',
          })}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
