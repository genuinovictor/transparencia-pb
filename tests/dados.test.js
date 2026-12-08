import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  buscarDca, brlCompacto, extrairFuncoes, paraCsv, ranking, total, urlDca, variacao,
} from "../assets/dados.js";

const itens = [
  { coluna: "Despesas Liquidadas", conta: "10 - Saúde", valor: 300, populacao: 10 },
  { coluna: "Despesas Liquidadas", conta: "10.301 - Atenção Básica", valor: 200, populacao: 10 },
  { coluna: "Despesas Liquidadas", conta: "12 - Educação", valor: 700, populacao: 10 },
  { coluna: "Despesas Empenhadas", conta: "12 - Educação", valor: 999, populacao: 10 },
  { coluna: "Despesas Liquidadas", conta: "Despesas Exceto Intraorçamentárias", valor: 1000, populacao: 10 },
];

test("extrai só despesas liquidadas no nível de função", () => {
  const d = extrairFuncoes(itens);
  assert.deepEqual(d.funcoes, { "10 - Saúde": 300, "12 - Educação": 700 });
  assert.equal(d.populacao, 10);
});

test("ranking ordena e calcula participação e valor por habitante", () => {
  const r = ranking(extrairFuncoes(itens));
  assert.equal(r[0].funcao, "Educação");
  assert.equal(r[0].participacao, 0.7);
  assert.equal(r[1].porHabitante, 30);
});

test("url usa os parâmetros da API do SICONFI", () => {
  const u = new URL(urlDca(25, 2023));
  assert.equal(u.searchParams.get("id_ente"), "25");
  assert.equal(u.searchParams.get("no_anexo"), "DCA-Anexo I-E");
});

test("buscarDca falha com mensagem clara quando não há dados", async () => {
  const fetchFn = async () => ({ ok: true, json: async () => ({ items: [] }) });
  await assert.rejects(() => buscarDca(1, 2023, { fetchFn }), /Sem dados/);
  const erro = async () => ({ ok: false, status: 503 });
  await assert.rejects(() => buscarDca(1, 2023, { fetchFn: erro }), /503/);
});

test("formatação e variação", () => {
  assert.equal(brlCompacto(2_500_000_000), "R$ 2,5 bi");
  assert.equal(brlCompacto(310_000_000), "R$ 310 mi");
  assert.equal(variacao(110, 100).toFixed(1), "10.0");
  assert.equal(variacao(5, 0), null);
});

test("csv usa ponto e vírgula para o Excel", () => {
  const csv = paraCsv(ranking(extrairFuncoes(itens)));
  assert.match(csv.split("\n")[1], /^Educação;700\.00;70\.00;70\.00$/);
});

test("snapshot do estado está íntegro", () => {
  const snap = JSON.parse(readFileSync(new URL("../data/estado_pb_snapshot.json", import.meta.url)));
  const anos = Object.keys(snap.anos);
  assert.ok(anos.length >= 10);
  for (const a of anos) {
    assert.ok(snap.anos[a].populacao > 3_000_000);
    assert.ok(total(snap.anos[a].funcoes) > 5e9);
  }
});
