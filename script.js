// formata um número como moeda brasileira
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
// aceita vírgula ou ponto como separador decimal
// retorna NaN se o usuário cancelar ou digitar algo inválido
function lerNumero(mensagem) {
  const resposta = prompt(mensagem);
  if (resposta === null) {
    return NaN; 
  }
  const texto = resposta.trim().replace(",", ".");
  if (texto === "") {
    return NaN;
  }
  return Number(texto);
}

function numeroValido(valor) {
  return !isNaN(valor);
}

// calculadora de descontos
function calcularPrecoFinal(preco, percentual) {
  const economia = preco * (percentual / 100);
  return preco - economia;
}

function calculadoraDescontos() {
  const preco = lerNumero("Informe o preço original do produto (R$):");
  if (!numeroValido(preco) || preco <= 0) {
    alert("Preço inválido. Informe um valor maior que zero.");
    return;
  }

  const desconto = lerNumero("Informe o percentual de desconto (0 a 100):");
  if (!numeroValido(desconto) || desconto < 0 || desconto > 100) {
    alert("Desconto inválido. Informe um valor entre 0 e 100.");
    return;
  }

  const precoFinal = calcularPrecoFinal(preco, desconto);
  const economizado = preco - precoFinal;

  alert(
    "CALCULADORA DE DESCONTOS\n\n" +
    "Preço original: " + formatarMoeda(preco) + "\n" +
    "Desconto: " + desconto + "%\n" +
    "Valor economizado: " + formatarMoeda(economizado) + "\n" +
    "Preço final: " + formatarMoeda(precoFinal)
  );
}

// calculadora de parcelas
function calcularParcela(total, quantidade) {
  return total / quantidade;
}

function calculadoraParcelas() {
  const total = lerNumero("Informe o valor total da compra (R$):");
  if (!numeroValido(total) || total <= 0) {
    alert("Valor inválido. Informe um valor maior que zero.");
    return;
  }

  const quantidade = lerNumero("Informe a quantidade de parcelas:");
  if (!numeroValido(quantidade) || !Number.isInteger(quantidade) || quantidade < 1) {
    alert("Quantidade de parcelas inválida. Informe um número inteiro maior ou igual a 1.");
    return;
  }

  const parcela = calcularParcela(total, quantidade);

  alert(
    "CALCULADORA DE PARCELAS\n\n" +
    "Valor total: " + formatarMoeda(total) + "\n" +
    "Quantidade de parcelas: " + quantidade + "\n" +
    "Valor de cada parcela: " + formatarMoeda(parcela)
  );
}

// simulador de investimentos
// rendimento sobre o saldo e, ao final do mês, o aporte
function simularInvestimento(inicial, aporte, taxaMensal, meses) {
  let saldo = inicial;
  const taxa = taxaMensal / 100;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa); // aplica o rendimento
    saldo = saldo + aporte;     // aporte ao final do mês
  }

  return saldo;
}

function simuladorInvestimentos() {
  const inicial = lerNumero("Informe o valor inicial do investimento (R$):");
  if (!numeroValido(inicial) || inicial < 0) {
    alert("Valor inicial inválido. Informe um valor maior ou igual a zero.");
    return;
  }

  const aporte = lerNumero("Informe o valor do aporte mensal (R$):");
  if (!numeroValido(aporte) || aporte < 0) {
    alert("Aporte inválido. Informe um valor maior ou igual a zero.");
    return;
  }

  const taxa = lerNumero("Informe a taxa de rendimento mensal (%):");
  if (!numeroValido(taxa) || taxa < 0) {
    alert("Taxa inválida. Informe um valor maior ou igual a zero.");
    return;
  }

  const meses = lerNumero("Informe o período do investimento (meses):");
  if (!numeroValido(meses) || !Number.isInteger(meses) || meses < 1) {
    alert("Período inválido. Informe um número inteiro de meses maior ou igual a 1.");
    return;
  }

  const saldoFinal = simularInvestimento(inicial, aporte, taxa, meses);
  const totalInvestido = inicial + aporte * meses;
  const rendimento = saldoFinal - totalInvestido;

  alert(
    "SIMULADOR DE INVESTIMENTOS\n\n" +
    "Investimento inicial: " + formatarMoeda(inicial) + "\n" +
    "Aportes (" + meses + " meses): " + formatarMoeda(aporte * meses) + "\n" +
    "Taxa de rendimento: " + taxa.toFixed(2).replace(".", ",") + "% ao mês\n\n" +
    "Saldo final: " + formatarMoeda(saldoFinal) + "\n" +
    "Total investido: " + formatarMoeda(totalInvestido) + "\n" +
    "Rendimento obtido: " + formatarMoeda(rendimento)
  );
}

// divisor de despesas
// cria um objeto que representa uma despesa
function criarDespesa(descricao, valor) {
  return {
    descricao: descricao,
    valor: valor
  };
}

// percorre o array somando o valor de cada despesa
function calcularTotal(despesas) {
  let total = 0;
  for (let i = 0; i < despesas.length; i++) {
    total += despesas[i].valor;
  }
  return total;
}

function dividirValor(total, pessoas) {
  return total / pessoas;
}

// percorre o array e monta o texto com o detalhamento
function montarDetalhamento(despesas) {
  let texto = "";
  for (const despesa of despesas) {
    texto += "• " + despesa.descricao + ": " + formatarMoeda(despesa.valor) + "\n";
  }
  return texto;
}

// solicita despesas ao usuário e devolve o array preenchido
// descrição vazia (ou Cancelar) encerra a inclusão
function coletarDespesas() {
  const despesas = [];
  let continuar = true;

  while (continuar) {
    const descricao = prompt(
      "Despesa nº " + (despesas.length + 1) + "\n" +
      "Informe a descrição (ex.: Almoço).\n" +
      "Deixe em branco ou clique em Cancelar para encerrar:"
    );

    if (descricao === null || descricao.trim() === "") {
      continuar = false;
    } else {
      const valor = lerNumero("Informe o valor de \"" + descricao.trim() + "\" (R$):");

      if (!numeroValido(valor) || valor <= 0) {
        alert("Valor inválido. A despesa não foi adicionada. Informe um valor maior que zero.");
      } else {
        despesas.push(criarDespesa(descricao.trim(), valor));
      }
    }
  }

  return despesas;
}

function divisorDespesas() {
  const despesas = coletarDespesas();

  if (despesas.length === 0) {
    alert("Nenhuma despesa foi informada.");
    return;
  }

  const pessoas = lerNumero("Informe a quantidade de pessoas na divisão:");
  if (!numeroValido(pessoas) || !Number.isInteger(pessoas) || pessoas <= 0) {
    alert("Quantidade de pessoas inválida. Informe um número inteiro maior que zero.");
    return;
  }

  const total = calcularTotal(despesas);
  const porPessoa = dividirValor(total, pessoas);

  alert(
    "DIVISOR DE DESPESAS\n\n" +
    "Total das despesas: " + formatarMoeda(total) + "\n" +
    "Quantidade de pessoas: " + pessoas + "\n" +
    "Valor por pessoa: " + formatarMoeda(porPessoa) + "\n\n" +
    "Detalhamento (" + despesas.length + " despesa(s)):\n" +
    montarDetalhamento(despesas)
  );
}

// menu principal 
function iniciarCentral() {
  const opcao = prompt(
    "CENTRAL DE UTILIDADES\n\n" +
    "1 - Calculadora de descontos\n" +
    "2 - Calculadora de parcelas\n" +
    "3 - Simulador de investimentos\n" +
    "4 - Divisor de despesas\n" +
    "0 - Sair\n\n" +
    "Escolha uma opção:"
  );

  if (opcao === null) {
    return;
  }

  switch (opcao.trim()) {
    case "1":
      calculadoraDescontos();
      break;
    case "2":
      calculadoraParcelas();
      break;
    case "3":
      simuladorInvestimentos();
      break;
    case "4":
      divisorDespesas();
      break;
    case "0":
      alert("Até logo!");
      break;
    default:
      alert("Opção inválida. Escolha um número de 0 a 4.");
  }
}
