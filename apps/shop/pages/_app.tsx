import type { AppProps } from "next/app";
import Head from "next/head";
import { useEffect, useState } from "react";
import { CartProvider, useLocalStorage } from "@example/data";
import {
  ChatButton,
  Footer,
  Header,
  LazyCookieBanner,
  Main,
  MAIN_CONTENT_ID,
  RouteProgress,
  SkipLink,
  type CookieConsent,
} from "@example/layout";
import "../styles/colors.css";
import "../styles/global.css";

export default function App({ Component, pageProps }: AppProps) {
  const [consent, setConsent] = useLocalStorage<CookieConsent | null>("cookie-consent", null);
  const [mounted, setMounted] = useState(false);
  const [bannerHidden, setBannerHidden] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Page ready: the first render has hydrated and its effects ran.
  useEffect(() => {
    performance.mark("app-hydrated");
  }, []);

  return (
    <CartProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Cairnline Outdoor</title>
      </Head>
      <SkipLink targetId={MAIN_CONTENT_ID} />
      <RouteProgress />
      <Header />
      <Main>
        <Component {...pageProps} />
      </Main>
      <Footer />
      <ChatButton />
      {mounted && consent === null && !bannerHidden && (
        <LazyCookieBanner onSave={setConsent} onClose={() => setBannerHidden(true)} />
      )}
    </CartProvider>
  );
}
