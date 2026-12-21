import { Gabarito, Inter } from "next/font/google";

export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

/** Títulos. Família brasileira (Naipe Foundry), com os acentos do português. */
export const gabarito = Gabarito({
  subsets: ["latin", "latin-ext"],
  variable: "--font-gabarito",
  display: "swap",
  weight: ["500", "600", "700"],
});
