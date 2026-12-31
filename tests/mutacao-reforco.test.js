import { describe, it, expect } from 'vitest';
import { avaliar, deslocarDiaUtil } from '../src/lib/regras.js';
describe('fronteiras que mutacao costuma quebrar', () => {
  it('antecipar nunca cai em dia nao util, esperar nunca volta', () => {
    expect(deslocarDiaUtil('2026-12-31', -1)).toBe('2026-12-30');
    expect(deslocarDiaUtil('2026-12-31', 1)).toBe('2027-01-04');
  });
  it('hoje igual ao dia seguro nao e urgente', () => {
    const r = avaliar({ tipoConta: 'consumo', canal: 'app', vencimento: '2026-12-25', valor: '', descricao: '' }, '2026-12-28');
    expect(r.veredito).toBe('pode-esperar'); expect(r.prazo.restantesMin).toBe(0);
  });
  it('valor zero e aceito, negativo nao', () => {
    const e = { tipoConta: 'boleto', canal: 'app', vencimento: '2026-12-28', descricao: '' };
    expect(avaliar({ ...e, valor: '0' }, '2026-12-20').ok).toBe(true);
    expect(avaliar({ ...e, valor: '-1' }, '2026-12-20').ok).toBe(false);
  });
});
