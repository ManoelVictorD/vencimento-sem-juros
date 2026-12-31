import { describe, it, expect } from 'vitest';
import { lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos, CHAVE } from '../src/lib/store.js';
import { normalizarEntrada, lerParametros, textoSeguro } from '../src/lib/validators.js';
const entrada = { tipoConta: 'consumo', canal: 'app', vencimento: '2026-12-25', valor: '10', descricao: '<img onerror>' };
function storageFalso() { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), mapa: m }; }
describe('store e validators', () => {
  it('salva, le, apaga, exporta e importa', () => {
    const s = storageFalso();
    expect(salvarCaso(s, { id: 'a', rotulo: 'Luz', salvoEm: '2026-12-31', entrada }).ok).toBe(true);
    expect(lerCasos(s)).toHaveLength(1); expect(lerCasos(s)[0].entrada.descricao).toBe('<img onerror>');
    const exp = exportarCasos(lerCasos(s)); expect(importarCasos(exp).casos).toHaveLength(1);
    expect(apagarCaso(s, 'a').ok).toBe(true); expect(lerCasos(s)).toHaveLength(0);
  });
  it('dado corrompido vira lista vazia ou erro legivel', () => {
    const s = storageFalso(); s.mapa.set(CHAVE, 'lixo'); expect(lerCasos(s)).toEqual([]);
    s.mapa.set(CHAVE, '{"x":1}'); expect(lerCasos(s)).toEqual([]);
    expect(importarCasos('lixo').ok).toBe(false); expect(importarCasos('{}').ok).toBe(false);
    expect(importarCasos(null).ok).toBe(false); expect(importarCasos('x'.repeat(200001)).ok).toBe(false);
    expect(salvarCaso(s, { entrada: null }).ok).toBe(false);
    const quebrado = { getItem: () => null, setItem: () => { throw new Error('x'); } };
    expect(salvarCaso(quebrado, { entrada }).ok).toBe(false);
    expect(apagarCaso(quebrado, 'a').ok).toBe(false);
  });
  it('normaliza e descarta chave extra; parametro so exemplo', () => {
    expect(normalizarEntrada({ ...entrada, extra: 1 }).extra).toBeUndefined();
    expect(normalizarEntrada(null)).toBeNull(); expect(normalizarEntrada([])).toBeNull();
    expect(lerParametros('?exemplo=1&hoje=2020-01-01')).toEqual({ exemplo: true });
    expect(lerParametros(null)).toEqual({ exemplo: false });
    expect(textoSeguro(42)).toBe(''); expect(textoSeguro(' a\u0000b ', 2)).toBe('ab');
  });
});
