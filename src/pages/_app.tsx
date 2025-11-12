import type { AppProps } from "next/app";
import "@/styles/style.css";
import { CharacterProvider } from "@/context/CharactersContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CharacterProvider>
      <Component {...pageProps} />
    </CharacterProvider>
  );
}
