import { Inter } from "next/font/google";

/** Variável com eixo óptico: em corpo grande a Inter usa o desenho próprio para títulos. */
export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
  axes: ["opsz"],
});
