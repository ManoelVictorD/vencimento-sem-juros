import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ehDiaUtil, motivoNaoUtil, deslocarDiaUtil } from "../src/lib/regras.js";

// Ramificacoes (A204, ESP-14): cada motivo de dia sem expediente e os
// dois sentidos do deslocamento, provados sobre datas reais do recorte.
describe("ramificacoes de dia util e motivo", () => {
  it("recesso bancario tem nome proprio", () => {
    expect(motivoNaoUtil("2026-12-31")).toBe("recesso bancário de fim de ano");
    expect(ehDiaUtil("2026-12-31")).toBe(false);
  });
  it("feriado nacional nao vira fim de semana generico", () => {
    expect(motivoNaoUtil("2027-04-21")).toBe("feriado nacional");
  });
  it("sabado e domingo nomeados cada um", () => {
    expect(motivoNaoUtil("2027-01-02")).toBe("sábado");
    expect(motivoNaoUtil("2027-01-03")).toBe("domingo");
  });
  it("dia util comum nao tem motivo e conta como util", () => {
    expect(motivoNaoUtil("2027-01-04")).toBe("");
    expect(ehDiaUtil("2027-01-04")).toBe(true);
  });
  it("data invalida nao e dia util nem desloca", () => {
    expect(ehDiaUtil("lixo")).toBe(false);
    expect(deslocarDiaUtil("2027-02-30", 1)).toBeNull();
  });
  it("deslocamento para frente e para tras atravessa o recesso", () => {
    expect(deslocarDiaUtil("2026-12-31", 1)).toBe("2027-01-04");
    expect(deslocarDiaUtil("2027-01-01", -1)).toBe("2026-12-30");
    expect(deslocarDiaUtil("2027-01-04", 1)).toBe("2027-01-04");
  });
  it("artefatos A204 nos documentos", () => {
    expect(readFileSync("docs/REVISAO-DESENHO-SEGURANCA.md", "utf8")).toContain("PW.2");
    expect(readFileSync("docs/SLO.md", "utf8")).toContain("DiRT");
  });
});
