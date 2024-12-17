import Script from 'next/script';

interface GoogleAnalyticsProps {
  gtag: string;
}

/**
 * Renders the Google Analytics script.
 * Use it in the `pages/_app.tsx` file inside the `Head` component.
 */
export const GoogleAnalytics = (props: GoogleAnalyticsProps) => (
  <>
    <Script
      strategy="afterInteractive"
      src={`https://www.googletagmanager.com/gtag/js?id=${props.gtag}`}
    />

    <Script id="google-analytics" strategy="afterInteractive">
      {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${props.gtag}');
        `}
    </Script>
  </>
);
