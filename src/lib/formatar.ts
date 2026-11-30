export function formatarPreco(valor: number): string {
  return Number(valor).toLocaleString("pt-BR");
}

// Preço 0 (ou vazio) = "sem preço divulgado": o site mostra "Consulte".
export function temPreco(valor: number | null | undefined): boolean {
  return Number(valor) > 0;
}

export function formatarPrecoExibicao(
  valor: number,
  finalidade: "venda" | "locacao"
): string {
  if (!temPreco(valor)) return "Consulte";
  return `R$ ${formatarPreco(valor)}${finalidade === "locacao" ? "/mês" : ""}`;
}

export function formatarFinalidade(finalidade: "venda" | "locacao"): string {
  return finalidade === "venda" ? "Venda" : "Locação";
}
