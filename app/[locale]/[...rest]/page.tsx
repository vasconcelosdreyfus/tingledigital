import { notFound } from "next/navigation";

/** Endereço desconhecido: 404 com o cabeçalho e o idioma da página. */
export default function UnknownPage() {
  notFound();
}
