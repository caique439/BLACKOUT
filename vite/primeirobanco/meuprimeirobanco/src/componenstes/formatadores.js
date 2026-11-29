export const ESTADOS = [
    "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS",
    "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC",
    "SP", "SE", "TO",
  ];
  
  export function somenteNumeros(valor = "") {
    return String(valor).replace(/\D/g, "");
  }
  
  // 000.000.000-00
  export function formatarCpf(valor = "") {
    const n = somenteNumeros(valor).slice(0, 11);
    return n
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1-$2");
  }
  
  // (00) 00000-0000 ou (00) 0000-0000
  export function formatarTelefone(valor = "") {
    const n = somenteNumeros(valor).slice(0, 11);
    if (n.length <= 2) return n.replace(/^(\d{0,2})/, "($1");
    if (n.length <= 6) return n.replace(/^(\d{2})(\d+)/, "($1) $2");
    if (n.length <= 10) return n.replace(/^(\d{2})(\d{4})(\d+)/, "($1) $2-$3");
    return n.replace(/^(\d{2})(\d{5})(\d+)/, "($1) $2-$3");
  }