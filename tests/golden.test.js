import { describe, it, expect } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { montarRelatorio } from '../src/lib/relatorio.js';
describe('golden do recesso 2026', () => {
  const casos = [
    ['consumo', '2026-12-25', '2026-12-28'], ['consumo', '2026-12-31', '2027-01-04'],
    ['tributo', '2026-12-31', '2026-12-30'], ['tributo', '2027-01-01', '2026-12-30'],
    ['boleto', '2026-12-26', '2026-12-28'], ['cartao', '2026-12-25', '2026-12-24'],
  ];
  for (const [tipoConta, vencimento, diaSeguro] of casos) {
    it(`${tipoConta} vencendo ${vencimento} tem dia seguro ${diaSeguro}`, () => {
      const e = { tipoConta, canal: 'app', vencimento, valor: '', descricao: '' };
      const r = avaliar(e, '2026-12-20'); expect(r.diaSeguro).toBe(diaSeguro);
      expect(montarRelatorio(e, r)).toContain('VENCIMENTO SEM JUROS');
    });
  }
  it('relatorio de resultado invalido e vazio', () => { expect(montarRelatorio({}, { ok: false })).toBe(''); });
});
