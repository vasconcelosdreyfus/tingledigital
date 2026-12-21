/**
 * Colunas de cada item numa grade de 6 (três por linha), sem deixar cartão sozinho no fim.
 * Sobrando 2, eles dividem a última linha. Sobrando 1, as duas últimas linhas viram pares
 * ou, com `wideLast`, o último ocupa a linha inteira (bom quando é o de texto mais longo).
 */
export function gridSpan(index: number, total: number, wideLast = false): 2 | 3 | 6 {
  const rest = total % 3;
  if (rest === 1 && (wideLast || total === 1)) return index === total - 1 ? 6 : 2;
  const pairs = rest === 1 ? 4 : rest;
  return index >= total - pairs ? 3 : 2;
}
