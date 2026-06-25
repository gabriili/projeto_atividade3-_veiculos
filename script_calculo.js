// Função para calcular IPVA
export function calcularIPVA(valor, combustivel, ano) {
    const anoAtual = new Date().getFullYear();
    const idade = anoAtual - ano;
  
    if (idade > 20) {
      return "Isento";
    }
  
    let taxa = 0;
    switch (combustivel) {
      case "gasolina": taxa = 0.20; break;
      case "etanol": taxa = 0.15; break;
      case "bicombustivel": taxa = 0.10; break;
      case "hibrido": taxa = 0.08; break;
      case "eletrico": taxa = 0.02; break;
    }
  
    return valor * taxa;
  }
  
  // Função para calcular seguro
  export function calcularSeguro(valor) {
    return valor * 0.10;
  }
  