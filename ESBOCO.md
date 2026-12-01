# Esboço da interface – Central de Utilidades

Estrutura comum às quatro ferramentas: à esquerda o formulário (entradas),
à direita o painel de resultado. Em telas pequenas, o resultado fica abaixo.

## Calculadora de Descontos
```
┌──────────────────────────────┬──────────────────────────────┐
│ [] Calculadora de Descontos  │ ✔ Resultado                 │
│ Preço original (R$)          │ Preço original:   R$ 200,00  │
│ [ 200,00                  ]  │ Desconto (15%):   R$ 30,00   │
│ Desconto (%)                 │ ───────────────────────────  │
│ [ 15                      ]  │ Preço final:      R$ 170,00  │
│ [   Calcular Desconto     ]  │                              │
└──────────────────────────────┴──────────────────────────────┘
```

## Calculadora de Parcelas
```
┌──────────────────────────────┬──────────────────────────────┐
│ [] Calculadora de Parcelas   │ ✔ Resultado                 │
│ Valor total da compra (R$)   │ Valor total:      R$ 1.200,00│
│ [ 1.200,00                ]  │ Nº de parcelas:   6          │
│ Quantidade de parcelas       │ ───────────────────────────  │
│ [ 6                       ]  │ Cada parcela:     R$ 200,00  │
│ [   Calcular Parcelas     ]  │ (mensagem de erro se inválido)│
└──────────────────────────────┴──────────────────────────────┘
```

## Simulador de Investimentos
```
┌──────────────────────────────┬──────────────────────────────┐
│ [] Simulador de Invest.      │ ✔ Resultado da Simulação     
│ Inicial (R$)  | Aporte (R$)  │ Saldo final:      R$ 3.609,33│
│ [1.000,00]    | [200,00]     │ Total investido:  R$ 3.400,00│
│ Taxa mensal % | Período (m)  │ Rendimento obtido:R$ 209,33  │
│ [1,00]        | [12]         │ Taxa: 1,00% ao mês           │
│ [  Simular Investimento   ]  │                              │
└──────────────────────────────┴──────────────────────────────┘
```

## Divisor de Despesas
```
┌──────────────────────────────┬──────────────────────────────┐
│ [] Divisor de Despesas       │ ✔ Resultado                  │
│ Descrição  [ Almoço       ]  │ Total das despesas: R$ 300,00│
│ Valor (R$) [ 80,00 ] [+Add]  │ Quantidade de pessoas: 4     │
│ Despesas incluídas:          │ ───────────────────────────  │
│  Almoço        R$ 80,00  🗑  │ Valor por pessoa:   R$ 75,00  │
│  Combustível   R$ 120,00 🗑  │ Detalhamento:                 │
│  Mercado       R$ 100,00 🗑  │  • Almoço: R$ 80,00 ...       │
│ Quantidade de pessoas [ 4 ]  │                              │
│ [     Dividir Despesas    ]  │                              │
└──────────────────────────────┴──────────────────────────────┘
```
