import { describe, it, expect } from 'vitest';
import { avaliar, ehDiaUtil, deslocarDiaUtil, formatarData, gerarIcs, motivoNaoUtil, parseData, validarEntrada } from '../src/lib/regras.js';
const base = { tipoConta: 'consumo', canal: 'app', vencimento: '2026-12-25', valor: '189,90', descricao: 'conta de luz' };
describe('dia util e recesso', () => {
  it('25/12, 31/12 e 01/01 nao sao uteis; 24/12 e util curto', () => {
    expect(ehDiaUtil('2026-12-25')).toBe(false); expect(ehDiaUtil('2026-12-31')).toBe(false);
    expect(ehDiaUtil('2027-01-01')).toBe(false); expect(ehDiaUtil('2026-12-24')).toBe(true);
    expect(ehDiaUtil('2026-12-26')).toBe(false); expect(ehDiaUtil('lixo')).toBe(false);
  });
  it('motivos e deslocamento', () => {
    expect(motivoNaoUtil('2026-12-25')).toContain('recesso');
    expect(motivoNaoUtil('2026-09-07')).toContain('feriado');
    expect(motivoNaoUtil('2026-12-26')).toBe('sábado'); expect(motivoNaoUtil('2026-12-27')).toBe('domingo');
    expect(motivoNaoUtil('2026-12-24')).toBe('');
    expect(deslocarDiaUtil('2026-12-25', 1)).toBe('2026-12-28');
    expect(deslocarDiaUtil('2027-01-01', -1)).toBe('2026-12-30');
    expect(deslocarDiaUtil('lixo', 1)).toBeNull();
  });
  it('parse e formato rejeitam data impossivel', () => {
    expect(parseData('2026-02-30')).toBeNull(); expect(parseData(null)).toBeNull();
    expect(formatarData('2026-12-25')).toBe('25/12/2026'); expect(formatarData('x')).toContain('não informada');
  });
});
describe('avaliar', () => {
  it('consumo no recesso espera o dia util seguinte', () => {
    const r = avaliar(base, '2026-12-23'); expect(r.ok).toBe(true);
    expect(r.veredito).toBe('pode-esperar'); expect(r.diaSeguro).toBe('2026-12-28');
    expect(r.textoPronto).toContain('28/12/2026'); expect(r.sinais.length).toBeGreaterThan(1);
  });
  it('tributo antecipa; cartao antecipa; boleto espera', () => {
    expect(avaliar({ ...base, tipoConta: 'tributo', vencimento: '2027-01-01' }, '2026-12-20').diaSeguro).toBe('2026-12-30');
    expect(avaliar({ ...base, tipoConta: 'cartao', vencimento: '2026-12-27' }, '2026-12-20').veredito).toBe('antecipe');
    expect(avaliar({ ...base, tipoConta: 'boleto', vencimento: '2026-12-27' }, '2026-12-20').diaSeguro).toBe('2026-12-28');
  });
  it('dia util e dia seguro passado', () => {
    expect(avaliar({ ...base, vencimento: '2026-12-24' }, '2026-12-20').veredito).toBe('no-dia');
    const r = avaliar(base, '2027-01-10'); expect(r.veredito).toBe('pague-hoje'); expect(r.blocoEscalada).toBeTruthy(); expect(r.graves).toBe(1);
  });
  it('canais agencia e debito automatico geram sinais proprios', () => {
    expect(avaliar({ ...base, canal: 'agencia' }, '2026-12-20').sinais.some((s) => s.titulo.includes('Agência'))).toBe(true);
    expect(avaliar({ ...base, canal: 'debito-automatico' }, '2026-12-20').sinais.some((s) => s.titulo.includes('Débito'))).toBe(true);
  });
  it('entrada invalida nunca lanca', () => {
    expect(avaliar(null, '2026-12-20').ok).toBe(false);
    expect(validarEntrada({ tipoConta: 'x', canal: 'y', vencimento: '2026-02-30', valor: '-5' }).length).toBe(4);
    expect(avaliar({ ...base, valor: '999999999' }, '2026-12-20').ok).toBe(false);
    expect(avaliar({ ...base, valor: '' }, 'lixo').ok).toBe(true);
  });
  it('ics escapa e carrega o dia seguro', () => {
    const r = avaliar({ ...base, descricao: 'luz; casa\nteste' }, '2026-12-20');
    const ics = gerarIcs({ ...base, descricao: 'luz; casa' }, r);
    expect(ics).toContain('DTSTART;VALUE=DATE:20261228'); expect(ics).not.toContain('luz; casa');
  });
});
