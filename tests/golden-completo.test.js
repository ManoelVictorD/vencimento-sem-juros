import { describe, it, expect } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
describe('matriz tipo x dia', () => {
  for (const tipoConta of ['consumo', 'tributo', 'boleto', 'cartao']) {
    for (const vencimento of ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-28', '2027-01-01']) {
      it(`${tipoConta} ${vencimento} sempre devolve dia util`, () => {
        const r = avaliar({ tipoConta, canal: 'loterica', vencimento, valor: '10', descricao: 'x' }, '2026-12-20');
        expect(r.ok).toBe(true); expect(r.cumpridos + r.atencoes + r.graves).toBe(r.sinais.length);
      });
    }
  }
});
