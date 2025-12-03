import type { AppProps } from "next/app";
import "../styles/globals.css";
import { useEffect } from "react";

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((reg) => {
            console.log("Service worker registrado:", reg.scope);
          })
          .catch((err) => {
            console.error("Error al registrar el service worker:", err);
          });
      });
    }
  }, []);

  return <Component {...pageProps} />;
}
