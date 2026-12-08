<div align="center">

# 📊 Transparência PB

**Para onde vai o dinheiro público da Paraíba? Painel interativo com os gastos do Governo do Estado e dos 223 municípios, com dados ao vivo do Tesouro Nacional.**

### [🔗 Abrir o painel](https://portif-lio-oficial.vercel.app/transparencia/)

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-1E4D7B?style=flat-square&logo=javascript&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4-1E4D7B?style=flat-square&logo=chartdotjs&logoColor=white)
![API](https://img.shields.io/badge/API-SICONFI%20%2F%20Tesouro-1E4D7B?style=flat-square)
![Vercel](https://img.shields.io/badge/deploy-Vercel-1E4D7B?style=flat-square&logo=vercel&logoColor=white)
![CI](https://github.com/genuinovictor/transparencia-pb/actions/workflows/ci.yml/badge.svg)

<img src="docs/preview.png" width="100%">

</div>

---

## O que o painel mostra

**Governo do Estado (2015 até o último ano declarado)**
- Gasto total, gasto por habitante e participação de Educação e Saúde, com variação em relação ao ano anterior
- As 10 áreas com maior gasto e a evolução de Educação, Saúde, Previdência e Segurança ao longo dos anos
- Tabela completa e ordenável com todas as áreas, exportável para CSV (abre direto no Excel)

**Comparar municípios**
- Escolha quaisquer dois dos 223 municípios e um ano
- Gasto **por habitante** em cada área, para comparar cidades de tamanhos diferentes de forma justa

## O que os dados mostram

- Em 2024, o Governo da Paraíba liquidou **R$ 18,9 bilhões**, cerca de R$ 4.700 por habitante.
- **Educação (22%) e Saúde (17%)** são as maiores áreas, seguidas de Previdência e Segurança Pública.
- A Saúde saltou de 12,6% do orçamento em 2015 para 16,6% em 2024, com aumento forte em 2020 e 2021, na pandemia.

## Como funciona

```mermaid
flowchart LR
    U[Navegador] -->|1. carrega na hora| S[Snapshot JSON<br>no próprio site]
    U -->|2. em paralelo| A[API SICONFI<br>Tesouro Nacional]
    A -->|sucesso| L[Dados ao vivo<br>+ anos novos]
    A -->|falha ou lentidão| S
```

- **Sem servidor:** é um site estático, hospedado de graça na Vercel. O navegador consulta direto a API pública do Tesouro.
- **Resiliente:** o painel abre na hora com um snapshot salvo e depois atualiza com os dados ao vivo. Se a API cair, o snapshot continua funcionando e o selo no topo avisa.
- **Atualiza sozinho:** quando o Tesouro publica um ano novo, ele aparece no painel sem mudar uma linha de código.
- **Testado:** a lógica de dados fica em um módulo de funções puras ([`assets/dados.js`](assets/dados.js)), separado da interface e coberto por testes com o runner nativo do Node.

## Rodar localmente

```bash
git clone https://github.com/genuinovictor/transparencia-pb.git
cd transparencia-pb
npx serve .     # ou: python -m http.server
npm test        # testes da camada de dados
```

## Fonte e metodologia

Tesouro Nacional, [SICONFI](https://siconfi.tesouro.gov.br), Declaração de Contas Anuais, Anexo I-E (despesa por função). Usei a **despesa liquidada**, ou seja, o serviço já foi entregue e reconhecido, o que é mais fiel que a despesa empenhada. Os valores são nominais, sem correção pela inflação, e o "por habitante" usa a população informada na própria declaração.

---

<div align="center">
Feito por <a href="https://www.linkedin.com/in/joaovictorgenuino/">João Victor Genuino</a> · Licença MIT
</div>
